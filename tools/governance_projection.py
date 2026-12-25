"""Read-only checks on normalized, authoritative snapshots. No capability grants.

Times are integer Unix seconds. Callers supply source ordering per subject,
the expected clean commit for each evidence-bearing node and a freshness policy.
Never persist room data or infer a holder from a public display prefix.
"""


def _time(value):
    return type(value) is int and value >= 0


def turn_status(snapshot, *, now, previous=0):
    """Check a new observation, including camera writes that advance generation."""
    if not isinstance(snapshot, dict) or not _time(now) or not _time(previous):
        return "stale"
    generation = snapshot.get("generation")
    if not _time(generation) or generation <= previous:
        return "stale"
    kind = snapshot.get("kind")
    if kind not in ("room", "claim"):
        return "stale"
    state = snapshot.get("state")
    if state in ("released", "revoked", "expired"):
        return state
    if state != "held":
        return "stale"
    limits = [snapshot.get("deadline")]
    if kind == "room":
        limits.append(snapshot.get("expires"))
    if not all(map(_time, limits)):
        return "stale"
    return "held" if now < min(limits) else "expired"


def standing(nodes, root, *, now, max_age):
    """Compute freshness over a bounded DAG. A parent cannot supply child proof."""
    if not (_time(now) and _time(max_age) and isinstance(nodes, dict)
            and len(nodes) <= 1024 and isinstance(root, str)):
        return "stale"
    visiting = set()
    # A shared subtree can be reached with different remaining depth budgets.
    heights = {}

    def fresh(key, depth):
        if depth > 64 or key in visiting or not key:
            return False
        if key in heights:
            return depth + heights[key] <= 64
        node = nodes.get(key)
        if not isinstance(node, dict):
            return False
        children, required = node.get("children"), node.get("required")
        for group in (children, required):
            if not isinstance(group, list) or len(group) > 128 or not all(
                    isinstance(item, str) and item for item in group):
                return False
        if not children and not required:
            return False
        evidence = node.get("evidence", {})
        commit = node.get("commit")
        if required and not (isinstance(commit, str) and commit and isinstance(evidence, dict)):
            return False
        for kind in required:
            item = evidence.get(kind)
            if not isinstance(item, dict):
                return False
            observed = item.get("observed_at")
            if not (_time(observed) and 0 <= now - observed <= max_age
                    and item.get("clean") is True and item.get("live") is True
                    and item.get("commit") == commit):
                return False
        visiting.add(key)
        if not all(fresh(child, depth + 1) for child in children):
            return False
        visiting.remove(key)
        heights[key] = max((1 + heights[child] for child in children), default=0)
        return True

    return "fresh" if fresh(root, 0) else "stale"

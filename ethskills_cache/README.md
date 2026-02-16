# ETHSkills Cache

This directory contains cached SKILL.md files from ETHSkills.com for offline reference.

## Purpose

The Research Agent uses this cache to:
- Find Solidity best practices
- Reference security patterns
- Discover implementation examples
- Avoid redundant network requests

## Usage

### Fetch Skills

**Using Bash script:**
```bash
cd scripts
chmod +x fetch_ethskills.sh

# Fetch default SKILL.md
./fetch_ethskills.sh

# Fetch specific URLs
./fetch_ethskills.sh https://ethskills.com/SKILL.md https://ethskills.com/OTHER.md

# Force re-download (ignore cache)
./fetch_ethskills.sh --force
```

**Using Node.js script:**
```bash
cd scripts

# Fetch default SKILL.md
node fetch_ethskills.js

# Fetch specific URLs
node fetch_ethskills.js https://ethskills.com/SKILL.md https://ethskills.com/OTHER.md

# Force re-download (ignore cache)
node fetch_ethskills.js --force
```

## Rate Limiting

Both scripts implement:
- 1 second delay between requests
- Caching to avoid re-downloading
- Respectful crawling practices

## File Format

Cached files include metadata:
```markdown
<!--
  Source: https://ethskills.com/SKILL.md
  Fetched: 2024-01-01 12:00:00 UTC
  Size: 12345 bytes
-->

[Original content follows...]
```

## Notes

- Files are cached indefinitely unless `--force` is used
- Cache directory is mounted in OpenClaw operator
- Research Agent checks cache before making network requests
- Do not commit large cache files to git (add to .gitignore if needed)

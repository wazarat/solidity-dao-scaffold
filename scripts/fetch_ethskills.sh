#!/bin/bash

# ETHSkills Fetcher - Safe, rate-limited skill document downloader
# Usage: ./fetch_ethskills.sh [--force] [URL1] [URL2] ...

set -e

# Configuration
CACHE_DIR="../ethskills_cache"
SLEEP_DURATION=1
DEFAULT_URL="https://ethskills.com/SKILL.md"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Parse arguments
FORCE=false
URLS=()

for arg in "$@"; do
    if [ "$arg" == "--force" ]; then
        FORCE=true
    else
        URLS+=("$arg")
    fi
done

# If no URLs provided, use default
if [ ${#URLS[@]} -eq 0 ]; then
    URLS=("$DEFAULT_URL")
fi

# Create cache directory if it doesn't exist
mkdir -p "$CACHE_DIR"

echo "ETHSkills Fetcher"
echo "================="
echo "Cache directory: $CACHE_DIR"
echo "Force refresh: $FORCE"
echo "URLs to fetch: ${#URLS[@]}"
echo ""

# Function to sanitize filename from URL
sanitize_filename() {
    local url="$1"
    # Extract filename from URL, replace special chars with underscores
    local filename=$(echo "$url" | sed 's|https\?://||' | sed 's|[^a-zA-Z0-9._-]|_|g')
    echo "${filename}.md"
}

# Function to fetch a single URL
fetch_url() {
    local url="$1"
    local filename=$(sanitize_filename "$url")
    local filepath="$CACHE_DIR/$filename"
    
    # Check if file exists and force flag is not set
    if [ -f "$filepath" ] && [ "$FORCE" = false ]; then
        echo -e "${YELLOW}⏭️  Skipping (cached):${NC} $filename"
        return 0
    fi
    
    echo -e "${GREEN}📥 Fetching:${NC} $url"
    
    # Fetch with curl
    if curl -f -s -L "$url" -o "$filepath"; then
        local size=$(wc -c < "$filepath")
        echo -e "${GREEN}✅ Saved:${NC} $filename (${size} bytes)"
        
        # Add metadata comment at the top
        local temp_file="${filepath}.tmp"
        {
            echo "<!-- "
            echo "  Source: $url"
            echo "  Fetched: $(date -u +"%Y-%m-%d %H:%M:%S UTC")"
            echo "  Size: ${size} bytes"
            echo "-->"
            echo ""
            cat "$filepath"
        } > "$temp_file"
        mv "$temp_file" "$filepath"
        
        return 0
    else
        echo -e "${RED}❌ Failed:${NC} $url"
        return 1
    fi
}

# Main fetch loop
success_count=0
fail_count=0

for url in "${URLS[@]}"; do
    if fetch_url "$url"; then
        ((success_count++))
    else
        ((fail_count++))
    fi
    
    # Sleep between requests (except for the last one)
    if [ $url != "${URLS[-1]}" ]; then
        echo "⏳ Sleeping ${SLEEP_DURATION}s to respect rate limits..."
        sleep $SLEEP_DURATION
    fi
done

# Summary
echo ""
echo "================="
echo "Summary:"
echo -e "${GREEN}✅ Success: $success_count${NC}"
if [ $fail_count -gt 0 ]; then
    echo -e "${RED}❌ Failed: $fail_count${NC}"
fi
echo ""
echo "Cache location: $CACHE_DIR"
echo ""

# List cached files
echo "Cached files:"
ls -lh "$CACHE_DIR" | tail -n +2 | awk '{print "  " $9 " (" $5 ")"}'

exit 0

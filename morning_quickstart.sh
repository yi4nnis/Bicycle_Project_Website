#!/bin/bash

# 🌅 MORNING QUICK-START SCRIPT
# Run this tomorrow morning to get everything ready!

echo "======================================"
echo "🌅 Good Morning! Setting up your FEA platform..."
echo "======================================"
echo ""

# Step 1: Check if we're in the right directory
if [ ! -f "mvp_fea_enhanced.html" ]; then
    echo "❌ Error: Not in the correct directory!"
    echo "Please cd to: /Users/yiannisshamtani/Bicycleproject_website"
    exit 1
fi

echo "✅ In correct directory"
echo ""

# Step 2: Check for FEA data
echo "📊 Checking for FEA data..."
if [ -f "models/fea/fea_summary.json" ]; then
    echo "✅ Found YOUR real FEA data: models/fea/fea_summary.json"
    echo "   Platform will use REAL data!"
    USING_REAL_DATA=true
else
    echo "⚠️  No real data found yet (models/fea/fea_summary.json)"
    echo "   Platform will use example data until you upload real results"
    USING_REAL_DATA=false
fi
echo ""

# Step 3: Check if server is already running
echo "🔍 Checking for running server..."
if lsof -ti:8080 > /dev/null 2>&1; then
    echo "✅ Server already running on port 8080"
    SERVER_RUNNING=true
else
    echo "⚠️  No server running. Starting now..."
    python3 -m http.server 8080 > /dev/null 2>&1 &
    sleep 2
    if lsof -ti:8080 > /dev/null 2>&1; then
        echo "✅ Server started successfully on port 8080"
        SERVER_RUNNING=true
    else
        echo "❌ Failed to start server"
        SERVER_RUNNING=false
    fi
fi
echo ""

# Step 4: Summary
echo "======================================"
echo "📋 SYSTEM STATUS:"
echo "======================================"
echo ""
if [ "$USING_REAL_DATA" = true ]; then
    echo "✅ FEA Data: REAL (your data)"
else
    echo "⚠️  FEA Data: EXAMPLE (placeholder)"
fi

if [ "$SERVER_RUNNING" = true ]; then
    echo "✅ Server: RUNNING on port 8080"
else
    echo "❌ Server: NOT RUNNING"
fi
echo ""

# Step 5: Show available pages
echo "======================================"
echo "🌐 YOUR WEBSITES:"
echo "======================================"
echo ""
echo "🔥 ENHANCED FEA PLATFORM (with charts!):"
echo "   http://localhost:8080/mvp_fea_enhanced.html"
echo ""
echo "📊 STANDARD FEA PLATFORM:"
echo "   http://localhost:8080/mvp_fea.html"
echo ""
echo "🔧 FULL PLATFORM (with 3D - if STL works):"
echo "   http://localhost:8080/mvp_caad.html"
echo ""

# Step 6: Next steps
echo "======================================"
echo "📝 NEXT STEPS:"
echo "======================================"
echo ""

if [ "$USING_REAL_DATA" = false ]; then
    echo "TO ADD YOUR REAL FEA DATA:"
    echo ""
    echo "  Option 1: Use Parser Script"
    echo "  --------------------------"
    echo "  1. Export CSV files from SolidWorks to models/fea/"
    echo "  2. Run: python3 parse_fea_csv.py"
    echo "  3. Refresh browser"
    echo ""
    echo "  Option 2: Manual Entry"
    echo "  ---------------------"
    echo "  1. Fill out: FEA_DATA_TEMPLATE.txt"
    echo "  2. Send to me (AI assistant)"
    echo "  3. I'll create the JSON for you"
    echo ""
    echo "  Option 3: Just Give Numbers"
    echo "  --------------------------"
    echo "  Just tell me max stress, displacement, safety factor"
    echo "  I'll format everything!"
    echo ""
else
    echo "✅ You're using real data! Great!"
    echo ""
    echo "You can still:"
    echo "  • Update data by running: python3 parse_fea_csv.py"
    echo "  • Export results from the website"
    echo "  • Compare different materials"
    echo ""
fi

# Step 7: Open browser
echo "======================================"
echo "🚀 LAUNCHING BROWSER..."
echo "======================================"
echo ""

if command -v open > /dev/null 2>&1; then
    open "http://localhost:8080/mvp_fea_enhanced.html"
    echo "✅ Browser opened!"
else
    echo "⚠️  Could not auto-open browser"
    echo "   Please manually open: http://localhost:8080/mvp_fea_enhanced.html"
fi

echo ""
echo "======================================"
echo "✨ ALL SET! Have a great day!"
echo "======================================"
echo ""
echo "💡 TIP: Keep this terminal window open (server is running here)"
echo ""

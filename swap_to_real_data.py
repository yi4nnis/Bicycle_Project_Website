#!/usr/bin/env python3
"""
One-Click Data Swap Script
Automatically updates website to use your real FEA data instead of examples
"""

import os
import json
from pathlib import Path

def check_real_data_exists():
    """Check if real FEA data file exists"""
    fea_file = Path("models/fea/fea_summary.json")
    return fea_file.exists()

def update_html_files():
    """Update all HTML files to use real data instead of example data"""
    html_files = [
        "mvp_fea.html",
        "mvp_fea_enhanced.html"
    ]
    
    updated_files = []
    
    for filename in html_files:
        filepath = Path(filename)
        if not filepath.exists():
            print(f"⚠️  {filename} not found, skipping...")
            continue
        
        with open(filepath, 'r') as f:
            content = f.read()
        
        # Replace example data with real data
        if "fea_summary_example.json" in content:
            new_content = content.replace(
                "fea_summary_example.json",
                "fea_summary.json"
            )
            
            with open(filepath, 'w') as f:
                f.write(new_content)
            
            updated_files.append(filename)
            print(f"✅ Updated {filename} to use real data")
        else:
            print(f"ℹ️  {filename} already using real data (or no update needed)")
    
    return updated_files

def validate_fea_data():
    """Validate that the FEA data file is properly formatted"""
    fea_file = Path("models/fea/fea_summary.json")
    
    try:
        with open(fea_file, 'r') as f:
            data = json.load(f)
        
        # Check required fields
        required_fields = ["material", "frameSize", "loadCases", "overallResults"]
        missing_fields = [field for field in required_fields if field not in data]
        
        if missing_fields:
            print(f"⚠️  Warning: Missing fields in FEA data: {', '.join(missing_fields)}")
            return False
        
        # Check load cases
        if len(data["loadCases"]) < 4:
            print(f"⚠️  Warning: Expected 4 load cases, found {len(data['loadCases'])}")
        
        print("✅ FEA data validation passed!")
        
        # Print summary
        print("\n📊 DATA SUMMARY:")
        print(f"   Material: {data.get('material', 'Unknown')}")
        print(f"   Frame Size: {data.get('frameSize', 'Unknown')}")
        print(f"   Load Cases: {len(data.get('loadCases', []))}")
        print(f"   Design Safety Factor: {data.get('overallResults', {}).get('designSafetyFactor', 'Unknown')}")
        
        return True
        
    except json.JSONDecodeError as e:
        print(f"❌ Error: FEA data file is not valid JSON: {e}")
        return False
    except Exception as e:
        print(f"❌ Error validating FEA data: {e}")
        return False

def create_backup():
    """Create backup of example data"""
    example_file = Path("models/fea/fea_summary_example.json")
    backup_file = Path("models/fea/fea_summary_example_backup.json")
    
    if example_file.exists() and not backup_file.exists():
        import shutil
        shutil.copy(example_file, backup_file)
        print("✅ Created backup of example data")

def main():
    print("=" * 60)
    print("🔄 ONE-CLICK DATA SWAP TOOL")
    print("=" * 60)
    print()
    
    # Step 1: Check if real data exists
    print("Step 1: Checking for real FEA data...")
    if not check_real_data_exists():
        print("❌ Real FEA data not found!")
        print()
        print("Expected file: models/fea/fea_summary.json")
        print()
        print("TO CREATE THIS FILE:")
        print("  1. Export CSV files from SolidWorks to models/fea/")
        print("  2. Run: python3 parse_fea_csv.py")
        print()
        print("OR:")
        print("  1. Fill out FEA_DATA_TEMPLATE.txt")
        print("  2. Send to AI assistant to convert to JSON")
        print()
        return
    
    print("✅ Real FEA data found!")
    print()
    
    # Step 2: Validate data
    print("Step 2: Validating FEA data...")
    if not validate_fea_data():
        print()
        response = input("⚠️  Validation warnings found. Continue anyway? (y/n): ")
        if response.lower() != 'y':
            print("Aborted.")
            return
    print()
    
    # Step 3: Create backup
    print("Step 3: Creating backup of example data...")
    create_backup()
    print()
    
    # Step 4: Update HTML files
    print("Step 4: Updating website files...")
    updated_files = update_html_files()
    print()
    
    # Step 5: Summary
    print("=" * 60)
    print("✅ DATA SWAP COMPLETE!")
    print("=" * 60)
    print()
    
    if updated_files:
        print(f"Updated {len(updated_files)} file(s):")
        for f in updated_files:
            print(f"  • {f}")
    else:
        print("No files needed updating (already using real data)")
    
    print()
    print("🎉 YOUR WEBSITE NOW USES REAL FEA DATA!")
    print()
    print("Next steps:")
    print("  1. Refresh your browser")
    print("  2. Check that data looks correct")
    print("  3. Export reports/configurations")
    print()
    print("To revert to example data:")
    print("  • Manually change 'fea_summary.json' back to 'fea_summary_example.json'")
    print("  • Or restore from backup: fea_summary_example_backup.json")
    print()
    print("=" * 60)

if __name__ == "__main__":
    main()

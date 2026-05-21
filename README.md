# SAP UI5 Demo - Table and List Issues

Demo application showing row height and layout issues when using Lists inside Table cells in SAP UI5 1.145.1.

## Environment
- **SAP UI5 Version**: 1.145.1 (OpenUI5)
- **Affected Controls**: `sap.ui.table.Table` and `sap.m.Table`

## Issues Demonstrated

### Example 1: sap.m.Table
Shows List layout issues inside table cells:
- Delete button appears below Input instead of to the right
- CustomListItem doesn't occupy full column width despite `width="100%"`

### Example 2: sap.ui.table.Table
Shows row height regression:
- Fixed row height clips content (List items not fully visible)
- Variable row height no longer works (worked in 1.42.2)

## How to Run

1. Clone the repository:
```bash
git clone https://github.com/alinemombach00/sap-ui5-demo.git
cd sap-ui5-demo
```

2. Start a local web server:
```bash
python3 -m http.server 8080
```

3. Open in browser:
```
http://localhost:8080
```

## Project Structure

```
sap-ui5-demo/
├── index.html                  # Bootstrap file
├── view/
│   └── Main.view.xml          # View with both table examples
├── controller/
│   └── Main.controller.js     # Controller logic
└── README.md
```

## Related Issue

This demo is referenced in issue: [link to OpenUI5 issue]

## Notes

- Uses only OpenUI5 SDK (https://sdk.openui5.org/1.145.1/)
- No SAPUI5-specific controls
- Demonstrates breaking changes from version 1.42.2 to 1.145.1

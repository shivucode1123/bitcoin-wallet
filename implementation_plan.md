# Update Footer Icons

The user wants to add three specific icons (App Store, Chrome, and Firefox) below the "Get Wallet for free" button in the footer, matching the design in the reference image.

## User Review Required

> [!IMPORTANT]
> I will be using icons from `react-icons/si` (Simple Icons) to match the brands. The styling will be updated to include rounded containers and backdrop blurs as seen in the reference.

## Proposed Changes

### [Component Name]

#### [MODIFY] [Footer.jsx](file:///c:/Users/ASUS%20ROG/Downloads/bitcoin-wallet/bitcoin-wallet/src/components/Footer.jsx)
- Import `SiAppstore`, `SiGooglechrome`, `SiFirefoxbrowser` from `react-icons/si`.
- Replace the placeholder colored circles with the actual brand icons.
- Update the layout and styling of the icon section to match the reference image.

## Verification Plan

### Automated Tests
- N/A (UI change)

### Manual Verification
- Check the footer to ensure the icons are correctly displayed below the button.
- Verify the text "Also available in browsers" is correctly styled.

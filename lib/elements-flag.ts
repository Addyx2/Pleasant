// Gateway and Peak are hidden while the pilot runs: no Elements list, no
// Element pages, no Peak tab in the Workers app or carer app, nothing raised
// in the Action Centre and no events sent to Canvas. The code and each
// agency's switch stay as they are. Set NEXT_PUBLIC_ELEMENTS_ON=1 (then
// redeploy) to show them again. No other imports, so the sidebar can use it too.
export const elementsOn = (): boolean => process.env.NEXT_PUBLIC_ELEMENTS_ON === "1";

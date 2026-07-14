export type Integration = {
  name: string;
  src: string;
  width: number;
  height: number;
};

/** Accounting & business platforms Collections Cloud partners or integrates with. */
export const integrations: Integration[] = [
  { name: "Xero", src: "/images/integrations/xero.png", width: 500, height: 500 },
  { name: "QuickBooks", src: "/images/integrations/quickbooks.png", width: 348, height: 348 },
  { name: "Sage", src: "/images/integrations/sage.png", width: 400, height: 400 },
  { name: "IRIS", src: "/images/integrations/iris.png", width: 225, height: 225 },
  { name: "Red Flag Alert", src: "/images/integrations/redflag.png", width: 420, height: 315 },
  { name: "Caspio", src: "/images/integrations/caspio.png", width: 420, height: 420 },
  { name: "Microsoft", src: "/images/integrations/microsoft.png", width: 666, height: 375 },
];

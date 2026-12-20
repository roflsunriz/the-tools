export {};
declare global {
  var TabController: any;
  var ConverterComponent: any;
  var ExchangeComponent: any;
  var NicoIdComponent: any;
  var TimezoneComponent: any;
  var BatteryComponent: any;
  var StoveComponent: any;
  var AlarmComponent: any;
  var KakakuPriceComponent: any;
}

declare module "*.css" {
  const css: string;
  export default css;
}

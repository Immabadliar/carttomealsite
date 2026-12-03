const symbols = {
  phone_iphone: "\ue32c",
  menu: "\ue5d2",
  close: "\ue5cd",
  shopping_basket: "\ue8cb",
  auto_awesome: "\ue65f",
  schedule: "\ue8b5",
  swap_horiz: "\ue8d4",
  add: "\ue145",
  battery_full: "\ue1a4",
  restaurant_menu: "\ue561",
  restaurant: "\ue56c",
  play_circle: "\ue1c4",
  photo_camera: "\ue412",
  inventory_2: "\ue1a1",
  check_circle: "\ue86c",
};

export type IconName = keyof typeof symbols;

export function Icon({name}: {name: IconName}) {
  return <span className="symbol" aria-hidden="true">{symbols[name]}</span>;
}

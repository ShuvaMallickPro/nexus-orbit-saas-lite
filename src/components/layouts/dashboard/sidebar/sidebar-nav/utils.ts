import { NavItem } from "./navigation";

export const checkIsActive = (current: string, item: NavItem): boolean => {
  if (item.children?.length) {
    return item.children.some((child) => checkIsActive(current, child));
  }

  return current === item.url;
};

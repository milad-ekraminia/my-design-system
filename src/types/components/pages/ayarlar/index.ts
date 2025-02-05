import { SvgProps } from "@/types/icons/types";

export type Message = {
  id: number;
  text: string;
};

export type Messages = Record<string, Message>;
export interface Permission {
  id: string;
  name: string;
  enabled: boolean;
}

export interface PermissionCategory {
  id: string;
  name: string;
  permissions: Permission[];
  Icon: (props: SvgProps) => JSX.Element;
}

export interface PermissionsState {
  categories: PermissionCategory[];
  togglePermission: (categoryId: string, permissionId: string) => void;
  toggleCategory: (categoryId: string) => void;
  toggleFullControl: (categoryId: string, enabled: boolean) => void;
}
export interface RoleTableRowType {
  adi: string;
  soyadı: string;
  kullanıcıAdı: string;
  ePosta: string;
  statü: "Aktif" | "Deaktif";
  actions?: unknown;
}
export interface  ayarlarUserDataType {
  adi: string;
  soyadı: string;
  kullanıcıAdı: string;
  ePosta: string;
  iletişimNumarası: string;
  birim: string;
  roller: string;
  statü: "Aktif" | "Pasif";
  sistemKayıtTarihi: string;
  lastText?: string;
}

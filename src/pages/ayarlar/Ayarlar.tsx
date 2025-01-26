import MainLayout from "@/components/layouts/page-layout/main-layout";
import { AyarLarCards } from "@/components/pages/ayarlar/ayarlar-cards";
import React from "react";

export const Ayarlar = () => {
  return (
    <MainLayout title="Ayarlar" hasNotification={false}>
      <AyarLarCards />
    </MainLayout>
  );
};

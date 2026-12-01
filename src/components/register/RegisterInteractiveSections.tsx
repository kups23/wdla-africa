"use client";

import { useState } from "react";
import RegisterCategories from "@/components/register/RegisterCategories";
import RegisterFormSection from "@/components/register/RegisterFormSection";

export default function RegisterInteractiveSections() {
  const [selectedCategory, setSelectedCategory] = useState("");

  return (
    <>
      <RegisterCategories onSelectCategory={setSelectedCategory} />
      <RegisterFormSection selectedCategory={selectedCategory} />
    </>
  );
}

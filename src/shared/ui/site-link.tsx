"use client";

import NextLink from "next/link";
import type { ComponentProps } from "react";
import { useCarriedQuery, withCarriedQuery } from "../lib/carried-query";

type Properties = Omit<ComponentProps<typeof NextLink>, "href"> & {
  href: string;
};

export function SiteLink({ href, ...rest }: Properties) {
  const query = useCarriedQuery();

  return <NextLink href={withCarriedQuery(href, query)} {...rest} />;
}

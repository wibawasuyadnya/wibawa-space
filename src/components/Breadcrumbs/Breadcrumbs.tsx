import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import { useRouter } from 'next/router';
import React, { useState, useEffect } from 'react';

type TextGenerator = (param: string, query: Record<string, string | string[] | undefined>) => Promise<string> | null;
type DefaultTextGenerator = (path: string, href?: string) => string;

const _defaultGetTextGenerator: TextGenerator = () => null;
const _defaultGetDefaultTextGenerator: DefaultTextGenerator = (path) => path;

const generatePathParts = (pathStr: string): string[] => {
  const pathWithoutQuery = pathStr.split("?")[0];
  return pathWithoutQuery.split("/").filter((v) => v.length > 0);
};

interface NextBreadcrumbsProps {
  getTextGenerator?: TextGenerator;
  getDefaultTextGenerator?: DefaultTextGenerator;
}

export default function NextBreadcrumbs({
  getTextGenerator = _defaultGetTextGenerator,
  getDefaultTextGenerator = _defaultGetDefaultTextGenerator,
}: NextBreadcrumbsProps) {
  const router = useRouter();

  const breadcrumbs = React.useMemo(function generateBreadcrumbs() {
    const asPathNestedRoutes = generatePathParts(router.asPath);
    const pathnameNestedRoutes = generatePathParts(router.pathname);

    const crumblist = asPathNestedRoutes.map((subpath, idx) => {
      const param = pathnameNestedRoutes[idx].replace("[", "").replace("]", "");
      const href = "/" + asPathNestedRoutes.slice(0, idx + 1).join("/");
      return {
        href,
        textGenerator: getTextGenerator(param, router.query),
        text: getDefaultTextGenerator(subpath, href),
      };
    });

    return [{ href: "/", text: "Home", textGenerator: null }, ...crumblist];
  }, [router.asPath, router.pathname, router.query, getTextGenerator, getDefaultTextGenerator]);

  return (
    <Breadcrumbs aria-label="breadcrumb">
      {breadcrumbs.map((crumb, idx) => (
        <Crumb {...crumb} key={idx} last={idx === breadcrumbs.length - 1} />
      ))}
    </Breadcrumbs>
  );
}

interface CrumbProps {
  text: string;
  textGenerator: Promise<string> | null;
  href: string;
  last?: boolean;
}

function Crumb({ text: defaultText, textGenerator, href, last = false }: CrumbProps) {
  const [text, setText] = useState<string>(defaultText);

  useEffect(() => {
    if (!textGenerator) return setText(defaultText);

    async function fetchData() {
      const currText = await textGenerator;
      if (currText) setText(currText);
    }

    fetchData();
  }, [defaultText, textGenerator]);

  if (last) {
    return <Typography color="text.primary">{text}</Typography>;
  }

  return (
    <Link underline="hover" color="inherit" href={href}>
      {text}
    </Link>
  );
}

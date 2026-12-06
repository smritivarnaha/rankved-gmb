import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/LoginForm";
import prisma from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Sign In | Local Panda GMB Manager",
  description:
    "Sign in to Local Panda GMB Manager to automate Google Business Profile posts, AI review replies, local rank tracking, and monthly client reports.",
  alternates: {
    canonical: "/login",
  },
};

const LEGACY_LOGIN_DESC =
  "Connect your Google account and manage all your business profiles from a single dashboard.";

const DEFAULT_LOGIN_SETTINGS = {
  loginBgUrl: "/login-bg.jpg",
  loginHeading: "Your Google Business, Managed in One Place.",
  loginDescription:
    "Local Panda GMB Manager lets you connect your Google account and manage posts, reviews, and local visibility across all your business profiles.",
  loginBgOpacity: 0.5,
};

async function getSettings() {
  try {
    const settings = await prisma.globalSetting.findUnique({
      where: { id: "settings" },
    });

    if (settings) {
      return {
        ...settings,
        loginDescription:
          !settings.loginDescription || settings.loginDescription === LEGACY_LOGIN_DESC
            ? DEFAULT_LOGIN_SETTINGS.loginDescription
            : settings.loginDescription,
      };
    }
    return DEFAULT_LOGIN_SETTINGS;
  } catch {
    return DEFAULT_LOGIN_SETTINGS;
  }
}

export default async function LoginPage() {
  const settings = await getSettings();

  return <LoginForm settings={settings} />;
}

export enum Directions {
  RTL = "rtl",
  LTR = "ltr",
}

export enum Languages {
  ENGLISH = "en",
  ARABIC = "ar",
}

export enum Routes {
  // Pages
  ROOT = "/",
  PROJECTS = "/projects",
  ABOUT = "/about",
  CONTACT = "/contact",

  // Auth
  LOGIN = "/auth/login",
  REGISTER = "/auth/register",
  FORGOT_PASSWORD = "/auth/forgot-password",
  RESET_PASSWORD = "/auth/reset-password",
  VERIFY = "/auth/verify",

  // Profile
  PROFILE = "/profile",
  PROFILE_SETTINGS = "/profile/settings",

  MAINTENANCE = "/maintenance",

  // Admin
  ADMIN = "/admin",
  // Admin Projects
  ADMIN_PROJECTS = "/admin/projects",
  ADMIN_PROJECTS_ADD = "/admin/projects/add",
  ADMIN_PROJECTS_UPDATE = "/admin/projects/update",
  // Admin Project Categories
  ADMIN_PROJECT_CATEGORIES = "/admin/project-categories",
  ADMIN_PROJECT_CATEGORIES_ADD = "/admin/project-categories/add",
  ADMIN_PROJECT_CATEGORIES_UPDATE = "/admin/project-categories/update",
  // Admin Messages
  ADMIN_MESSAGES = "/admin/messages",
  // Admin Users
  ADMIN_USERS = "/admin/users",
  // Admin Settings
  ADMIN_SETTINGS = "/admin/settings",
  ADMIN_SETTINGS_GENERAL = "/admin/settings/general",
  ADMIN_SETTINGS_HOMEPAGE = "/admin/settings/home",
}

export enum Pages {
  HOME = "Home",
  PRODUCTS = "Products",
  ABOUT = "About",
  CONTACT = "Contact",
  PROFILE = "Profile",
  LOGIN = "signin",
  Register = "signup",
  FORGOT_PASSWORD = "forgot-password",
  CATEGORIES = "Categories",
  USERS = "Users",
  NEW = "new",
  EDIT = "edit",
}

export enum Environments {
  PROD = "production",
  DEV = "development",
}

export enum UserRole {
  USER = "USER",
  ADMIN = "ADMIN",
}
export enum UserStatus {
  ACTIVE = "ACTIVE",
  BANNED = "BANNED",
}

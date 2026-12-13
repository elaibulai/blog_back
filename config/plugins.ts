import type { Core } from "@strapi/strapi";

const allowedMediaTypes = [
  "image/*",
  "video/*",
  "audio/*",
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.*",
  "text/plain",
  "text/csv",
];

const deniedTypes = [
  "image/svg+xml",
  "application/vnd.microsoft.portable-executable",
  "application/x-msdownload",
  "application/x-msdos-program",
  "application/x-executable",
  "application/x-dosexec",
  "application/x-sh",
  "text/x-shellscript",
  "application/x-mach-binary",
];

const config = ({
  env,
}: Core.Config.Shared.ConfigParams): Core.Config.Plugin => ({
  "users-permissions": {
    config: {
      jwtManagement: "refresh",
      sessions: {
        httpOnly: true,
      },
    },
  },
  upload: {
    config: {
      providerOptions: {
        localServer: {
          maxage: 300000,
        },
      },
      sizeLimit: 250 * 1024 * 1024, // 256mb in bytes
      breakpoints: {
        xlarge: 1920,
        large: 1000,
        medium: 750,
        small: 500,
      },
      security: {
        allowedTypes: allowedMediaTypes,
        deniedTypes: deniedTypes,
      },
    },
  },
  "webp-converter": {
    enabled: true,
    config: {
      // mimeTypes that converts to WebP. Default is ['image/png', 'image/jpeg', 'image/jpg']
      mimeTypes: undefined,
      options: {
        // WebP options: https://sharp.pixelplumbing.com/api-output#webp
      },
    },
  },
  graphql: {
    config: {
      defaultLimit: 25, // 查询未指定时，默认返回 25 条
      maxLimit: 100, // 客户端能请求的最大数量，比如 ?pagination[pageSize]=100
      depthLimit: 10, // 查询的最大嵌套深度，防止复杂递归查询
      // apolloServer: {    // 可选：高级配置，如需要可取消注释
      //   introspection: true,
      // },
    },
  },
  "sortable-entries": {
    enabled: true,
  }
});

export default config;

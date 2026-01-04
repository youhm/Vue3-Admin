import Mock from "mockjs";
import type { MockMethod } from "vite-plugin-mock";

export default [
  {
    url: "/api/geeker/logout",
    method: "post",
    response: ({ body }) => {
      return {
        code: 200,
        msg: "成功"
      };
    }
  }
] as MockMethod[];

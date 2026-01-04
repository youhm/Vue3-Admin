import Mock from "mockjs";
import type { MockMethod } from "vite-plugin-mock";

export default [
  {
    url: "/api/geeker/login",
    method: "post",
    response: ({ body }) => {
      const { username, password } = body;

      const md5Pwd = "e10adc3949ba59abbe56e057f20f883e";

      if ((username === "admin" && password === md5Pwd) || (username === "user" && password === md5Pwd)) {
        return {
          code: 200,
          data: {
            access_token: username === "admin" ? "bqddxxwqmfncffacvbpkuxvwvqrhln" : "unufvdotdqxuzfbdygovfmsbftlvbn"
          },
          msg: "成功"
        };
      }

      return {
        code: 401,
        data: null,
        msg: "用户名或密码错误"
      };
    }
  }
] as MockMethod[];

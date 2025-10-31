const userList = [
  {
    id: 1,
    name: "张三",
    username: "admin",
    avatar: "https://avatars.githubusercontent.com/u/44080404?v=4"
  },
  {
    id: 2,
    name: "李四",
    username: "lisi",
    avatar: "https://avatars.githubusercontent.com/u/44080404?v=4"
  },
  {
    id: 3,
    name: "王五",
    username: "wangwu",
    avatar: "https://avatars.githubusercontent.com/u/44080404?v=4"
  },
  {
    id: 4,
    name: "赵六",
    username: "zhaoliu",
    avatar: "https://avatars.githubusercontent.com/u/44080404?v=4"
  },
  {
    id: 5,
    name: "孙七",
    username: "sunqi",
    avatar: "https://avatars.githubusercontent.com/u/44080404?v=4"
  },
  {
    id: 6,
    name: "周八",
    username: "zhouba",
    avatar: "https://avatars.githubusercontent.com/u/44080404?v=4"
  },
  {
    id: 7,
    name: "吴九",
    username: "wujui",
    avatar: "https://avatars.githubusercontent.com/u/44080404?v=4"
  },
  {
    id: 8,
    name: "郑十",
    username: "zhengshi",
    avatar: "https://avatars.githubusercontent.com/u/44080404?v=4"
  }
];

export interface User {
  id: string;
  username: string;
  name: string;
  avatar: string;
}

/**
 * 获取用户信息
 * @param username
 */
export const getByUsername = (username: string) => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        code: 200,
        success: true,
        message: "操作成功",
        data: userList.find(item => item.username === username)
      });
    }, 200);
  });
};

/**
 * 查询用户列表
 */
export const getList = (userIds?: string[]) => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        code: 200,
        success: true,
        message: "操作成功",
        data: Array.isArray(userIds)
          ? userList.filter(item => userIds.includes(item.username))
          : userList
      });
    });
  });
};

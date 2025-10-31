const roleList = [
  {
    id: "1",
    name: "项目经理"
  },
  {
    id: "2",
    name: "产品经理"
  },
  {
    id: "3",
    name: "高级开发工程师"
  },
  {
    id: "4",
    name: "中级开发工程师"
  },
  {
    id: "5",
    name: "项目总监"
  },
  {
    id: "6",
    name: "产品策划"
  },
  {
    id: "7",
    name: "客服"
  },
  {
    id: "8",
    name: "销售经理"
  }
];

export interface Role {
  id: string;
  name: string;
}

/**
 * 获取角色信息
 * @param id
 */
export const getById = (id: string) => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        code: 200,
        success: true,
        message: "操作成功",
        data: roleList.find(item => item.id === id)
      });
    });
  });
};

/**
 * 查询角色列表
 */
export const getList = (roleIds?: string[]) => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        code: 200,
        success: true,
        message: "操作成功",
        data: Array.isArray(roleIds)
          ? roleList.filter(item => roleIds.includes(item.id))
          : roleList
      });
    }, 300);
  });
};

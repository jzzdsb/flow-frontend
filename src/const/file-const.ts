/**
 * 文件存储类型常量-数据字典attachfile_type的值
 */
const FILE_TYPE_CONST = {
  /** 模板文件 */
  TEMPLATE: "1",
  /** 知识库附件 */
  KNOWLEDGE: "2",
  /** 数据导入 */
  DATA_IMPORT: "3",
  /** 附件 */
  ATTACHMENT: "4",

  PMS: {
    /** 项目储备库相关附件 */
    PROJECT_RESERVE: "5",
    /** 项目预立项项目建议书附件 */
    PROJECT_PROPOSAL: "6",
    /** 项目预立项其他附件 */
    PROJECT_OTHER: "7",
    /** 项目立项中标证明材料附件 */
    PROJECT_BID: "8",
    /** 项目立项垫资实施项目界定依据附件 */
    PROJECT_ADVANCE: "9",
    /** 项目立项紧急实施请示程序附件 */
    PROJECT_EMERGENCY: "10",
    /** 项目立项可行性研究报告附件 */
    PROJECT_STUDY: "11",
    /** 项目立项专家评审意见表附件 */
    PROJECT_EXPERT: "12",
    /** 项目立项内审意见表附件 */
    PROJECT_INSIDE: "13",
    /** 项目立项评审意见修改表附件 */
    PROJECT_REVIEW: "14",
    /** 项目立项其他附件 */
    PROJECT_OTHERS: "15"
  }
};
/**
 * 文件存储桶名常量
 */
const FILE_BUCKET_CONST = {
  /** 项目管理 */
  PMS: "pms",
  /** 客户关系管理 */
  CRM: "crm",
  /** 用户管理 */
  UPMS: "upms"
};
/**
 * 文件上传组件配置常量
 */
const FILE_UPLOAD_PROPS_CONST = {
  /**
   * 文件上传路径
   */
  action: "/upms/file/upload",
  /** 上传组件数据类型
   * string、object、json
   */
  dataType: "object",
  /**
   * 返回数据结构体propsHttp配置
   */
  propsHttp: {
    res: "attachFiles",
    url: "id",
    name: "name"
  },
  /**
   * 文件上传组件配置
   */
  props: {
    label: "name",
    value: "id"
  }
};
export { FILE_TYPE_CONST, FILE_BUCKET_CONST, FILE_UPLOAD_PROPS_CONST };

export const FILE_CONST = {
  /** 文件存储类型常量 */
  FILE_TYPE_CONST,
  /** 文件存储桶名常量 */
  FILE_BUCKET_CONST,
  /** 文件上传组件配置常量 */
  FILE_UPLOAD_PROPS_CONST
};

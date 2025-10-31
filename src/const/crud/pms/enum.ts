/**
 * 审核状态枚举
 */
export enum APPROVAL_STATUS_ENUM {
  /** 草稿 */
  DRAFT = "1",
  /** 待审核 */
  PENDING = "2",
  /** 审核通过 */
  APPROVED = "3",
  /** 已驳回 */
  REJECTED = "4"
}

/**
 * 项目按钮权限枚举
 */
export enum BUTTON_ENUM {
  /** 添加 */
  ADD = "addBtn",
  /** 编辑 */
  EDIT = "editBtn",
  /** 删除 */
  DELETE = "delBtn",
  /** 查看 */
  VIEW = "viewBtn",
  /** 审核 */
  APPROVE = "approveBtn",
  /** 撤销 */
  REVOKE = "revokeBtn"
}

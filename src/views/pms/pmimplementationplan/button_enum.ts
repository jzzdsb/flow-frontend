export enum BUTTON_ENUM {
  /** 添加 */
  ADD = "addBtn",
  /** 编辑 */
  EDIT = "editBtn",
  /** 查看 */
  VIEW = "viewBtn",
  /** 初审 */
  APPROVE = "approveBtn",
  /** 提交评审 */
  SUBMIT_REVIEW = "submitReview",
  /** 评审 */
  REVIEW = "review",
  /** 提交签审 */
  SUBMIT_SIGN = "submitSign",
  /** 签审 */
  SIGN = "sign"
}
/**
 * 审核状态枚举
 */
export enum STATUS_ENUM {
  // 草稿-1 待初审-2 完成初审-3 初审驳回-4 评审中-5 评审完成-6 签审中-7 签审完成-8 签审驳回-9
  /** 草稿 */
  DRAFT = "1",
  /** 待初审 */
  FIRST_TRIAL = "2",
  /** 完成初审 */
  FIRST_TRIAL_COMPLETE = "3",
  /** 初审驳回 */
  FIRST_TRIAL_REJECT = "4",
  /** 评审中 */
  REVIEWING = "5",
  /** 评审完成 */
  REVIEW_COMPLETE = "6",
  /** 签审中 */
  SIGNING = "7",
  /** 签审完成 */
  SIGN_COMPLETE = "8",
  /** 签审驳回 */
  SIGN_REJECT = "9"
}

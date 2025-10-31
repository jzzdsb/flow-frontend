export const approvalFormOption = {
  submitBtn: false,
  emptyBtn: false,
  labelWidth: 100,
  labelPosition: "right",
  span: 24,
  detail: false,
  column: [
    {
      label: "审批结果",
      prop: "approvalResult",
      type: "select",
      dicData: [
        { label: "通过", value: "1" },
        { label: "拒绝", value: "0" }
      ],
      rules: [
        {
          required: true,
          message: "请选择审批结果",
          trigger: "change"
        }
      ]
    },
    {
      label: "备注",
      prop: "remark",
      type: "textarea",
      maxlength: 300,
      showWordLimit: true,
      minRows: 3
    }
  ]
};

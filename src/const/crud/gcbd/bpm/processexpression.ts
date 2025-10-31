import { useI18n } from "@/locales/setupI18n";
const { $t } = useI18n();
export const tableOption = {
    dialogDrag: true,
    dialogMenuPosition: 'right',
    border: false,
    stripe: true,
    menuAlign: "center",
    align: "center",
    menuType: "text",
    searchShow: false,
    searchMenuSpan: 6,
    searchLabelWidth: 100,
    searchLabelPosition: 'right',
    labelPosition: 'right',
    filters: false,
    index: false,
    selection: false,
    reserveSelection: false,
    menu: true,
    gridBtn: false,
    editBtn: true,
    delBtn: true,
    filterBtn: false,
    column: [
            {
                label: $t("gcbd.bpm.processexpression.id"),
                prop: "id",
                editDisplay: false,
                addDisplay: false,
            },
            {
                label: $t("gcbd.bpm.processexpression.name"),
                prop: "name",
                search: true,
                maxlength: 64,
                rules: [
                    {
                        required: true,
                        message: $t("commons.notNull",[ $t("gcbd.bpm.processexpression.name") ]),
                        trigger: ['blur', 'change']
                    },
                    {
                        max: 64,
                        message: $t("commons.lengthTips",{ length: 64 })
                    },
                ]
            },
            {
                label: $t("gcbd.bpm.processexpression.status"),
                prop: "status",
                type: 'select',
                search: true,
                rules: [
                    {
                        required: true,
                        message: $t("commons.notNull",[ $t("gcbd.bpm.processexpression.status") ]),
                        trigger: ['blur', 'change']
                    },
                ],
                dicData: [
                    {
                        label: '开启',
                        value: 1
                    },
                    {
                        label: '关闭',
                        value: 0
                    }
                ]
            },
            {
                label: $t("gcbd.bpm.processexpression.expression"),
                prop: "expression",
                maxlength: 1024,
                rules: [
                    {
                        required: true,
                        message: $t("commons.notNull",[ $t("gcbd.bpm.processexpression.expression") ]),
                        trigger: ['blur', 'change']
                    },
                    {
                        max: 1024,
                        message: $t("commons.lengthTips",{ length: 1024 })
                    },
                ]
            },
            // {
            //     label: $t("gcbd.bpm.processexpression.creator"),
            //     prop: "creator",
            //     overHidden: true,
            //     search: true,
            //     addDisabled: false,
            //     editDisabled: false,
            //     viewDisabled: false,
            //     display: true,
            //     hide: false,
            //     maxlength: 64,
            //     showWordLimit: true,
            //     rules: [
            //         {
            //             max: 64,
            //             message: $t("commons.lengthTips",{ length: 64 })
            //         },
            //     ]
            // },
            // {
            //     label: $t("gcbd.bpm.processexpression.createTime"),
            //     prop: "createTime",
            //     overHidden: true,
            //     search: true,
            //     addDisabled: false,
            //     editDisabled: false,
            //     viewDisabled: false,
            //     display: true,
            //     hide: false,
            //     rules: [
            //         {
            //             required: true,
            //             message: $t("commons.notNull",[ $t("gcbd.bpm.processexpression.createTime") ]),
            //             trigger: ['blur', 'change']
            //         },
            //     ]
            // },
            // {
            //     label: $t("gcbd.bpm.processexpression.updater"),
            //     prop: "updater",
            //     overHidden: true,
            //     search: true,
            //     addDisabled: false,
            //     editDisabled: false,
            //     viewDisabled: false,
            //     display: true,
            //     hide: false,
            //     maxlength: 64,
            //     showWordLimit: true,
            //     rules: [
            //         {
            //             max: 64,
            //             message: $t("commons.lengthTips",{ length: 64 })
            //         },
            //     ]
            // },
            // {
            //     label: $t("gcbd.bpm.processexpression.updateTime"),
            //     prop: "updateTime",
            //     overHidden: true,
            //     search: true,
            //     addDisabled: false,
            //     editDisabled: false,
            //     viewDisabled: false,
            //     display: true,
            //     hide: false,
            //     rules: [
            //         {
            //             required: true,
            //             message: $t("commons.notNull",[ $t("gcbd.bpm.processexpression.updateTime") ]),
            //             trigger: ['blur', 'change']
            //         },
            //     ]
            // },
            // {
            //     label: $t("gcbd.bpm.processexpression.deleted"),
            //     prop: "deleted",
            //     overHidden: true,
            //     search: true,
            //     addDisabled: false,
            //     editDisabled: false,
            //     viewDisabled: false,
            //     display: true,
            //     hide: false,
            //     rules: [
            //         {
            //             required: true,
            //             message: $t("commons.notNull",[ $t("gcbd.bpm.processexpression.deleted") ]),
            //             trigger: ['blur', 'change']
            //         },
            //     ]
            // },
    ]
}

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
    showOverflowTooltip: true,
    menu: true,
    editBtn: true,
    delBtn: true,
    gridBtn: false,
    column: [
        {
            label: $t("gcbd.bpm.usergroup.id"),
            prop: "id",
            editDisplay: false,
            addDisplay: false, 
        },
        {
            label: $t("gcbd.bpm.usergroup.name"),
            prop: "name",
            search: true,
            rules: [
                {
                    required: true,
                    message: $t("commons.notNull", [$t("gcbd.bpm.usergroup.name")]),
                    trigger: ['blur', 'change']
                },
                {
                    max: 30,
                    message: $t("commons.lengthTips", { length: 30 })
                },
            ]
        },
        {
            label: $t("gcbd.bpm.usergroup.description"),
            prop: "description",
            rules: [
                {
                    required: true,
                    message: $t("commons.notNull", [$t("gcbd.bpm.usergroup.description")]),
                    trigger: ['blur', 'change']
                },
                {
                    max: 255,
                    message: $t("commons.lengthTips", { length: 255 })
                },
            ]
        },
        {
            label: $t("gcbd.bpm.usergroup.userIds"),
            prop: "userIds",
            type: 'select',
            clearable: true,
            multiple: true,
            filterable: true,
            rules: [
                {
                    required: true,
                    message: $t("commons.notNull", [$t("gcbd.bpm.usergroup.userIds")]),
                    trigger: ['blur', 'change']
                },
            ],
            props: {
                label: 'nickName',
                value: 'id'
            },
            dicUrl: '/upms/user/list'
        },
        {
            label: $t("gcbd.bpm.usergroup.status"),
            prop: "status",
            search: true,
            type: 'select',
            rules: [
                {
                    required: true,
                    message: $t("commons.notNull", [$t("gcbd.bpm.usergroup.status")]),
                    trigger: ['blur', 'change']
                },
            ],
            dicData: [
                {
                    label: '启用',
                    value: 0
                },
                {
                    label: '停用',
                    value: 1
                }
            ]
        },
    ]
}

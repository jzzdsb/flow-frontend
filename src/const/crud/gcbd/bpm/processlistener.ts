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
    searchMenuSpan: 6,
    searchLabelWidth: 100,
    searchLabelPosition: 'right',
    searchShow: false,
    labelPosition: 'right',
    showOverflowTooltip: true,
    menu: true,
    gridBtn: false,
    editBtn: true,
    delBtn: true,
    column: [
            {
                label: $t("gcbd.bpm.processlistener.name"),
                prop: "name",
                search: true,
                maxlength: 30,
                rules: [
                    {
                        required: true,
                        message: $t("commons.notNull",[ $t("gcbd.bpm.processlistener.name") ]),
                        trigger: ['blur', 'change']
                    },
                    {
                        max: 30,
                        message: $t("commons.lengthTips",{ length: 30 })
                    },
                ]
            },
            {
                label: $t("gcbd.bpm.processlistener.type"),
                prop: "type",
                search: true,
                type: 'select',
                rules: [
                    {
                        required: true,
                        message: $t("commons.notNull",[ $t("gcbd.bpm.processlistener.type") ]),
                        trigger: ['blur', 'change']
                    },
                ],
                dicData: [
                    {
                        label: '执行监听器',
                        value: 'execution'
                    },
                    {
                        label: '任务监听器',
                        value: 'task'
                    }
                ]
            },
            {
                label: $t("gcbd.bpm.processlistener.status"),
                prop: "status",
                type: 'select',
                rules: [
                    {
                        required: true,
                        message: $t("commons.notNull",[ $t("gcbd.bpm.processlistener.status") ]),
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
                label: $t("gcbd.bpm.processlistener.event"),
                prop: "event",
                type: 'select',
                rules: [
                    {
                        required: true,
                        message: $t("commons.notNull",[ $t("gcbd.bpm.processlistener.event") ]),
                        trigger: ['blur', 'change']
                    }
                ],
                dicData: [
                    {
                        label: '创建',
                        value: 'create'
                    },
                    {
                        label: '指派',
                        value: 'assignment'
                    },
                    {
                        label: '完成',
                        value: 'complete'
                    },
                    {
                        label: '删除',
                        value: 'delete'
                    },
                    {
                        label: '更新',
                        value: 'update'
                    },
                    {
                        label: '超时',
                        value: 'timeout'
                    }
                ]
            },
            {
                label: $t("gcbd.bpm.processlistener.valueType"),
                prop: "valueType",
                type: 'select',
                rules: [
                    {
                        required: true,
                        message: $t("commons.notNull",[ $t("gcbd.bpm.processlistener.valueType") ]),
                        trigger: ['blur', 'change']
                    }
                ],
                dicData: [
                    {
                        label: 'Java 类',
                        value: 'class'
                    },
                    {
                        label: '代理表达式',
                        value: 'delegateExpression'
                    },
                    {
                        label: '表达式',
                        value: 'expression'
                    }
                ]
            },
            {
                label: $t("gcbd.bpm.processlistener.value"),
                prop: "value",
                rules: [
                    {
                        required: true,
                        message: $t("commons.notNull",[ $t("gcbd.bpm.processlistener.value") ]),
                        trigger: ['blur', 'change']
                    },
                    {
                        max: 1024,
                        message: $t("commons.lengthTips",{ length: 1024 })
                    },
                ]
            },
    ]
}

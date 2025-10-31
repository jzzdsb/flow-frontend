import { useI18n } from "@/locales/setupI18n";
const { $t } = useI18n();
export const tableOption = {
    dialogDrag: true,
    border: false,
    stripe: true,
    menuAlign: "center",
    align: "center",
    menuType: "text",
    searchShow: false,
    addBtn: true,
    gridBtn: false,
    editBtn: true,
    searchMenuSpan: 6,
    searchLabelWidth: 100,
    column: [
        {
            label: $t("gcbd.bpm.actremodel.name"),
            prop: "name",
            search: true,
            rules: [

                {
                    max: 255,
                    message: $t("commons.lengthTips", { length: 255 })
                },

            ]
        },
        // {
        //     label: $t("gcbd.bpm.actremodel.rev"),
        //     prop: "rev",
        //     sortable: true,
        //     editDisplay: false, //编辑表单隐藏
        //     addDisplay: false, // 新增表单隐藏
        // },
        {
            label: $t("gcbd.bpm.actremodel.key"),
            prop: "key",
            search: true,
            rules: [

                {
                    max: 255,
                    message: $t("commons.lengthTips", { length: 255 })
                },

            ]
        },


        {
            label: $t("gcbd.bpm.actremodel.category"),
            prop: "category",
            type: "tree",
            props: {
                label: 'name',
                value: 'code'
            },
            rules: [
                {
                    required: true,
                    message: "流程分类",
                    trigger: "change"
                }
            ],
            dicUrl: "/bpm/bpmCategory/tree"
        },
        {
            label: $t("gcbd.bpm.actremodel.version"),
            prop: "version",
            sortable: true,
            editDisplay: false, //编辑表单隐藏
            addDisplay: false, // 新增表单隐藏
        },
        // {
        //     label: $t("gcbd.bpm.actremodel.createTime"),
        //     prop: "createTime",
        //     sortable: true,
        //     rules: [
        //     ]
        // },
        // {
        //     label: $t("gcbd.bpm.actremodel.lastUpdateTime"),
        //     prop: "lastUpdateTime",
        //     sortable: true,
        //     rules: [
        //     ]
        // },
        // {
        //     label: $t("gcbd.bpm.actremodel.metaInfo"),
        //     prop: "metaInfo",
        //     sortable: true,
        //     rules: [
        //         {
        //             max: 4000,
        //             message: $t("commons.lengthTips", { length: 4000 })
        //         },
        //     ]
        // },
        // {
        //     label: $t("gcbd.bpm.actremodel.deploymentId"),
        //     prop: "deploymentId",
        //     sortable: true,
        //     rules: [
        //         {
        //             max: 64,
        //             message: $t("commons.lengthTips", { length: 64 })
        //         },
        //     ]
        // },
        // {
        //     label: $t("gcbd.bpm.actremodel.editorSourceValueId"),
        //     prop: "editorSourceValueId",
        //     sortable: true,
        //     rules: [
        //         {
        //             max: 64,
        //             message: $t("commons.lengthTips", { length: 64 })
        //         },
        //     ]
        // },
        // {
        //     label: $t("gcbd.bpm.actremodel.editorSourceExtraValueId"),
        //     prop: "editorSourceExtraValueId",
        //     sortable: true,
        //     rules: [
        //         {
        //             max: 64,
        //             message: $t("commons.lengthTips", { length: 64 })
        //         },
        //     ]
        // },
    ]
}

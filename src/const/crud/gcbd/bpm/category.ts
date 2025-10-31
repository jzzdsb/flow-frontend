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
    gridBtn: false,
    addBtn: true,
    delBtn: true,
    editBtn: true,
    excelBtn: false,
    printBtn: false,
    viewBtn: false,
    searchMenuSpan: 6,
    searchLabelWidth: 90,
    searchLabelPosition: 'right',
    column: [
        {
            label: $t("gcbd.bpm.category.id"),
            prop: "id",
            search: true,
            // rules: [
            //     {
            //         required: true,
            //         message: $t("gcbd.bpm.category.id") + $t("commons.notNull"),
            //         trigger: 'blur'
            //     },
            //     {
            //         max: 32,
            //         message: $t("commons.lengthTips", { length: 32 })
            //     },
            // ]
        },
        {
            label: $t("gcbd.bpm.category.name"),
            prop: "name",
            search: true,
            rules: [
                {
                    max: 30,
                    message: $t("commons.lengthTips", { length: 30 })
                },
            ]
        },
        {
            label: $t("gcbd.bpm.category.code"),
            prop: "code",
            search: true,
            rules: [
                {
                    max: 30,
                    message: $t("commons.lengthTips", { length: 30 })
                },
            ]
        },
        {
            label: $t("gcbd.bpm.category.description"),
            prop: "description",
            search: true,
            rules: [
                {
                    required: true,
                    message: $t("gcbd.bpm.category.description") + $t("commons.notNull"),
                    trigger: 'blur'
                },
                {
                    max: 255,
                    message: $t("commons.lengthTips", { length: 255 })
                },
            ]
        },
        {
            label: $t("gcbd.bpm.category.sort"),
            prop: "sort",
            sortable: true,
            type: 'number',
            controls: false
        },
    ]
}

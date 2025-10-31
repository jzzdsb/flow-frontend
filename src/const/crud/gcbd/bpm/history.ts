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
    searchMenuSpan: 6,
    column: [
        
            {
                label: $t("gcbd.bpm.history.id"),
                prop: "id",
                sortable: true,
                rules: [
                    
                        {
                            required: true,
                            message: $t("gcbd.bpm.history.id") + $t("commons.notNull"),
                            trigger: 'blur'
                        },
                                        
                        {
                            max: 64,
                            message: $t("commons.lengthTips",{ length: 64})
                        },
                    
                ]
            },

            
            {
                label: $t("gcbd.bpm.history.rev"),
                prop: "rev",
                sortable: true,
                rules: [
                                        
                ]
            },

            
            {
                label: $t("gcbd.bpm.history.category"),
                prop: "category",
                sortable: true,
                rules: [
                                        
                        {
                            max: 255,
                            message: $t("commons.lengthTips",{ length: 255})
                        },
                    
                ]
            },

            
            {
                label: $t("gcbd.bpm.history.name"),
                prop: "name",
                sortable: true,
                rules: [
                                        
                        {
                            max: 255,
                            message: $t("commons.lengthTips",{ length: 255})
                        },
                    
                ]
            },

            
            {
                label: $t("gcbd.bpm.history.key"),
                prop: "key",
                sortable: true,
                rules: [
                    
                        {
                            required: true,
                            message: $t("gcbd.bpm.history.key") + $t("commons.notNull"),
                            trigger: 'blur'
                        },
                                        
                        {
                            max: 255,
                            message: $t("commons.lengthTips",{ length: 255})
                        },
                    
                ]
            },

            
            {
                label: $t("gcbd.bpm.history.version"),
                prop: "version",
                sortable: true,
                rules: [
                    
                        {
                            required: true,
                            message: $t("gcbd.bpm.history.version") + $t("commons.notNull"),
                            trigger: 'blur'
                        },
                                        
                ]
            },

            
            {
                label: $t("gcbd.bpm.history.deploymentId"),
                prop: "deploymentId",
                sortable: true,
                rules: [
                                        
                        {
                            max: 64,
                            message: $t("commons.lengthTips",{ length: 64})
                        },
                    
                ]
            },

            
            {
                label: $t("gcbd.bpm.history.resourceName"),
                prop: "resourceName",
                sortable: true,
                rules: [
                                        
                        {
                            max: 4000,
                            message: $t("commons.lengthTips",{ length: 4000})
                        },
                    
                ]
            },

            
            {
                label: $t("gcbd.bpm.history.dgrmResourceName"),
                prop: "dgrmResourceName",
                sortable: true,
                rules: [
                                        
                        {
                            max: 4000,
                            message: $t("commons.lengthTips",{ length: 4000})
                        },
                    
                ]
            },

            
            {
                label: $t("gcbd.bpm.history.description"),
                prop: "description",
                sortable: true,
                rules: [
                                        
                        {
                            max: 4000,
                            message: $t("commons.lengthTips",{ length: 4000})
                        },
                    
                ]
            },

            
            {
                label: $t("gcbd.bpm.history.hasStartFormKey"),
                prop: "hasStartFormKey",
                sortable: true,
                rules: [
                                        
                ]
            },

            
            {
                label: $t("gcbd.bpm.history.hasGraphicalNotation"),
                prop: "hasGraphicalNotation",
                sortable: true,
                rules: [
                                        
                ]
            },

            
            {
                label: $t("gcbd.bpm.history.suspensionState"),
                prop: "suspensionState",
                sortable: true,
                rules: [
                                        
                ]
            },

                    
            {
                label: $t("gcbd.bpm.history.engineVersion"),
                prop: "engineVersion",
                sortable: true,
                rules: [
                                        
                        {
                            max: 255,
                            message: $t("commons.lengthTips",{ length: 255})
                        },
                    
                ]
            },

            
            {
                label: $t("gcbd.bpm.history.derivedFrom"),
                prop: "derivedFrom",
                sortable: true,
                rules: [
                                        
                        {
                            max: 64,
                            message: $t("commons.lengthTips",{ length: 64})
                        },
                    
                ]
            },

            
            {
                label: $t("gcbd.bpm.history.derivedFromRoot"),
                prop: "derivedFromRoot",
                sortable: true,
                rules: [
                                        
                        {
                            max: 64,
                            message: $t("commons.lengthTips",{ length: 64})
                        },
                    
                ]
            },

            
            {
                label: $t("gcbd.bpm.history.derivedVersion"),
                prop: "derivedVersion",
                sortable: true,
                rules: [
                    
                        {
                            required: true,
                            message: $t("gcbd.bpm.history.derivedVersion") + $t("commons.notNull"),
                            trigger: 'blur'
                        },
                                        
                ]
            },

        
    ]
}
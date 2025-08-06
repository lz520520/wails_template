export namespace common_model {
	
	export class CommonConfigOption {
	    title: string;
	    key: string;
	    web_key: string;
	    default_value: any;
	    default_value_dynamic?: boolean;
	    tips?: string;
	    default_options?: string[];
	    auto_setting?: boolean;
	    form_required?: boolean;
	    form_hidden: boolean;
	    form_component_type?: number;
	    form_config_type?: string;
	    show_in_table: boolean;
	    col_width?: number;
	    col_fixed?: string;
	    col_hidden?: boolean;
	    edit?: boolean;
	    sort?: string;
	    custom_filter_dropdown?: boolean;
	    row_group?: boolean;
	
	    static createFrom(source: any = {}) {
	        return new CommonConfigOption(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.title = source["title"];
	        this.key = source["key"];
	        this.web_key = source["web_key"];
	        this.default_value = source["default_value"];
	        this.default_value_dynamic = source["default_value_dynamic"];
	        this.tips = source["tips"];
	        this.default_options = source["default_options"];
	        this.auto_setting = source["auto_setting"];
	        this.form_required = source["form_required"];
	        this.form_hidden = source["form_hidden"];
	        this.form_component_type = source["form_component_type"];
	        this.form_config_type = source["form_config_type"];
	        this.show_in_table = source["show_in_table"];
	        this.col_width = source["col_width"];
	        this.col_fixed = source["col_fixed"];
	        this.col_hidden = source["col_hidden"];
	        this.edit = source["edit"];
	        this.sort = source["sort"];
	        this.custom_filter_dropdown = source["custom_filter_dropdown"];
	        this.row_group = source["row_group"];
	    }
	}
	export class CommonConfigOptionsResp {
	    status: boolean;
	    msg: string;
	    options: CommonConfigOption[];
	    err: string;
	
	    static createFrom(source: any = {}) {
	        return new CommonConfigOptionsResp(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.status = source["status"];
	        this.msg = source["msg"];
	        this.options = this.convertValues(source["options"], CommonConfigOption);
	        this.err = source["err"];
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class CommonReq {
	    msg: string;
	
	    static createFrom(source: any = {}) {
	        return new CommonReq(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.msg = source["msg"];
	    }
	}
	export class CommonResp {
	    status: boolean;
	    msg: string;
	    err: string;
	
	    static createFrom(source: any = {}) {
	        return new CommonResp(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.status = source["status"];
	        this.msg = source["msg"];
	        this.err = source["err"];
	    }
	}
	export class DBInfo {
	    info: Record<string, any>;
	
	    static createFrom(source: any = {}) {
	        return new DBInfo(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.info = source["info"];
	    }
	}
	export class DBManageReq {
	    module: string;
	    operation: string;
	    conditions: DBInfo[];
	    info: Record<string, any>;
	
	    static createFrom(source: any = {}) {
	        return new DBManageReq(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.module = source["module"];
	        this.operation = source["operation"];
	        this.conditions = this.convertValues(source["conditions"], DBInfo);
	        this.info = source["info"];
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class DBManageResp {
	    status: boolean;
	    msg: number[];
	    err: string;
	    infos: DBInfo[];
	
	    static createFrom(source: any = {}) {
	        return new DBManageResp(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.status = source["status"];
	        this.msg = source["msg"];
	        this.err = source["err"];
	        this.infos = this.convertValues(source["infos"], DBInfo);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class DynamicFormReq {
	    change_key: string;
	    trick_key: string;
	
	    static createFrom(source: any = {}) {
	        return new DynamicFormReq(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.change_key = source["change_key"];
	        this.trick_key = source["trick_key"];
	    }
	}
	export class DynamicFormResp {
	    status: boolean;
	    err: string;
	    values: string[];
	
	    static createFrom(source: any = {}) {
	        return new DynamicFormResp(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.status = source["status"];
	        this.err = source["err"];
	        this.values = source["values"];
	    }
	}
	export class LanguageEncodeReq {
	    data: string;
	    src_charset: string;
	    dst_charset: string;
	
	    static createFrom(source: any = {}) {
	        return new LanguageEncodeReq(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.data = source["data"];
	        this.src_charset = source["src_charset"];
	        this.dst_charset = source["dst_charset"];
	    }
	}
	export class LanguageEncodeResp {
	    status: boolean;
	    msg: string;
	    err: string;
	    data: string;
	
	    static createFrom(source: any = {}) {
	        return new LanguageEncodeResp(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.status = source["status"];
	        this.msg = source["msg"];
	        this.err = source["err"];
	        this.data = source["data"];
	    }
	}
	export class TaskPauseReq {
	    task_id: string;
	    status: string;
	
	    static createFrom(source: any = {}) {
	        return new TaskPauseReq(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.task_id = source["task_id"];
	        this.status = source["status"];
	    }
	}
	export class TaskStatus {
	    task_type: string;
	    status: string;
	    task_id: string;
	    params: Record<string, any>;
	
	    static createFrom(source: any = {}) {
	        return new TaskStatus(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.task_type = source["task_type"];
	        this.status = source["status"];
	        this.task_id = source["task_id"];
	        this.params = source["params"];
	    }
	}
	export class TaskStatusResp {
	    status: boolean;
	    task_status: TaskStatus;
	    err: string;
	
	    static createFrom(source: any = {}) {
	        return new TaskStatusResp(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.status = source["status"];
	        this.task_status = this.convertValues(source["task_status"], TaskStatus);
	        this.err = source["err"];
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class TasksResp {
	    status: boolean;
	    tasks: TaskStatus[];
	    err: string;
	
	    static createFrom(source: any = {}) {
	        return new TasksResp(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.status = source["status"];
	        this.tasks = this.convertValues(source["tasks"], TaskStatus);
	        this.err = source["err"];
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}

}

export namespace main {
	
	export class AppStatus {
	    run_mode: string;
	    memory_usage: string;
	    cpu_percent: string;
	
	    static createFrom(source: any = {}) {
	        return new AppStatus(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.run_mode = source["run_mode"];
	        this.memory_usage = source["memory_usage"];
	        this.cpu_percent = source["cpu_percent"];
	    }
	}

}


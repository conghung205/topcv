import { z } from "zod";

const id = z.string().regex(/^[1-9]\d*$/, "Vui lòng chọn giá trị hợp lệ.");
const optionalText = z.string().trim().optional();
const emptyToUndefined = (value) =>
    typeof value === "string" && value.trim() === "" ? undefined : value;

const toNumber = (value) => {
    const normalized = emptyToUndefined(value);
    return typeof normalized === "string" ? Number(normalized) : normalized;
};

const optionalInteger = (min, label, minMessage) =>
    z.preprocess(
        toNumber,
        z
            .number({ error: `${label} phải là số.` })
            .int(`${label} phải là số nguyên.`)
            .min(min, minMessage)
            .optional(),
    );

export const createJobSchema = z
    .object({
        title: z.string().trim().min(1, "Vui lòng nhập tiêu đề tin."),
        category_id: id,
        company_address_ids: z
            .array(id)
            .min(1, "Vui lòng chọn ít nhất một địa chỉ làm việc.")
            .refine(
                (ids) => new Set(ids).size === ids.length,
                "Địa chỉ làm việc không được trùng.",
            ),

        description: optionalText,
        requirement: optionalText,
        benefit: optionalText,
        qualification: optionalText,
        work_type: z
            .string()
            .trim()
            .min(1, "Vui lòng chọn hình thức làm việc."),
        working_time: optionalText,

        experience_from: optionalInteger(0, "Kinh nghiệm tối thiểu").transform(
            (value) => value ?? null,
        ),
        experience_to: optionalInteger(
            0,
            "Kinh nghiệm tối đa",
            "Kinh nghiệm tối đa phải từ 0 trở lên.",
        ),
        min_salary: optionalInteger(
            1000,
            "Lương tối thiểu",
            "Lương tối thiểu phải từ 1.000 đồng trở lên.",
        ),
        max_salary: optionalInteger(
            1000,
            "Lương tối đa",
            "Lương tối đa phải từ 1.000 đồng trở lên.",
        ),
        quantity: z.preprocess(
            toNumber,
            z
                .number({ error: "Vui lòng nhập số lượng tuyển hợp lệ." })
                .int("Số lượng tuyển phải là số nguyên.")
                .min(1, "Số lượng tuyển phải ít nhất là 1."),
        ),
        due_date: z.preprocess(emptyToUndefined, z.iso.date().optional()),
    })
    .refine(
        ({ min_salary, max_salary }) =>
            min_salary === undefined ||
            max_salary === undefined ||
            min_salary <= max_salary,
        {
            path: ["max_salary"],
            message: "Lương tối đa phải lớn hơn hoặc bằng lương tối thiểu.",
        },
    )
    .refine(
        ({ experience_from, experience_to }) =>
            experience_from === undefined ||
            experience_to === undefined ||
            experience_from <= experience_to,
        {
            path: ["experience_to"],
            message:
                "Số năm kinh nghiệm tối đa phải lớn hơn hoặc bằng số năm tối thiểu.",
        },
    );

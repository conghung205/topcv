import { useQuery } from "@tanstack/react-query";
import { provinceService } from "../services/provinceService";

export const useProvinces = () => {
    return useQuery({
        queryKey: ["provinces"],
        queryFn: provinceService.getProvinces,
    });
};

export const useWards = (provinceId) => {
    return useQuery({
        queryKey: ["wards", provinceId],
        queryFn: () => provinceService.getWards(provinceId),
        enabled: !!provinceId,
    });
};

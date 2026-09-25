import { useEffect, useMemo, useState } from "react";

import { SelectOption, SelectOptionValue } from "@/lib/types";
import { UseInfiniteScrollOptions } from "@/lib/types/common-hooks";
import { useDebounce } from "./use-debounce";
import { useInfiniteScroll } from "./use-infinite-scroll";

type UseApiSelectOptions<
  ItemType extends object,
  OptionType extends SelectOption,
> = Omit<UseInfiniteScrollOptions<ItemType>, "fetchFunction"> & {
  defaultOption?: OptionType | null;
  fetchFunction?: (
    query: BaseApiQueryParams,
  ) => Promise<ApiResponse<ItemType[]>>;
  objectToSelectOption: (obj: ItemType) => OptionType;
};

export function useApiSelect<
  ItemType extends object,
  OptionType extends SelectOption = SelectOption,
>({
  queryKey,
  queryFn,
  fetchFunction,
  objectToSelectOption,
  defaultOption,
}: UseApiSelectOptions<ItemType, OptionType>) {
  const [search, setSearch] = useState<string>("");
  const [selectedOption, setSelectedOption] = useState<
    OptionType | null | undefined
  >(defaultOption);
  const debouncedSearch = useDebounce({ value: search });

  const {
    data: pageData,
    refetch,
    isLoading,
    onScroll,
    hasPreviousPage,
    hasNextPage,
    isFetching,
  } = useInfiniteScroll<ItemType>({
    queryKey,
    queryFn: queryFn
      ? queryFn
      : async ({ pageParam }) => {
          const response = await fetchFunction?.({
            page: String(pageParam),
            limit: "20",
            search: debouncedSearch,
          });

          return response?.data ?? [];
        },
  });
  const data = pageData?.pages?.flatMap((page) => page);

  const selectOptions: OptionType[] = useMemo(() => {
    let doesDefaultItemExist = false;

    const options =
      data?.map((item) => {
        const createdOption = objectToSelectOption(item);

        if (createdOption.value === defaultOption?.value) {
          doesDefaultItemExist = true;
        }
        return createdOption;
      }) ?? [];

    if (!doesDefaultItemExist && defaultOption) {
      options.push(defaultOption);
    }

    return options;
  }, [data, defaultOption, objectToSelectOption]);

  const handleSelectedOption = (value: string | number | undefined) => {
    const newSelectedItem = data?.find(
      (item) => objectToSelectOption(item).value === value,
    );
    setSelectedOption(
      newSelectedItem ? objectToSelectOption(newSelectedItem) : null,
    );
  };

  const onValueChange = (
    onChange: (value?: SelectOptionValue) => void,
    option: OptionType | null,
  ) => {
    onChange(option?.value);
    handleSelectedOption(option?.value);
  };

  useEffect(() => {
    refetch();
  }, [debouncedSearch, refetch]);

  return {
    isLoading,
    selectedOption,
    debouncedSearch,
    setSearch,
    selectOptions,
    handleSelectedOption,
    setSelectedOption,
    data,
    onValueChange,
    hasNextPage,
    hasPreviousPage,
    onScroll,
    isFetching,
    refetch,
  };
}

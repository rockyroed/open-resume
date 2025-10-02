import { Form, FormSection } from "components/ResumeForm/Form";
import {
  Input,
  BulletListTextarea,
} from "components/ResumeForm/Form/InputGroup";
import type { CreateHandleChangeArgsWithDescriptions } from "components/ResumeForm/types";
import { useAppDispatch, useAppSelector } from "lib/redux/hooks";
import { changeCustom, selectCustom } from "lib/redux/resumeSlice";
import type { ResumeCustom } from "lib/redux/types";

export const CustomForm = () => {
  const customSectionsRaw = useAppSelector(selectCustom);
  const dispatch = useAppDispatch();

  const customSections = Array.isArray(customSectionsRaw) 
    ? customSectionsRaw 
    : [{ title: "", descriptions: (customSectionsRaw as any)?.descriptions || [] }];

  const showDelete = customSections.length > 1;

  return (
    <Form form="custom" addButtonText="Add Custom Section">
      {customSections.map(({ title, descriptions }, idx) => {
        const handleCustomChange = (
          ...[
            field,
            value,
          ]: CreateHandleChangeArgsWithDescriptions<ResumeCustom>
        ) => {
          // TS doesn't support passing union type to single call signature
          // https://github.com/microsoft/TypeScript/issues/54027
          // any is used here as a workaround
          dispatch(changeCustom({ idx, field, value } as any));
        };
        const showMoveUp = idx !== 0;
        const showMoveDown = idx !== customSections.length - 1;

        return (
          <FormSection
            key={idx}
            form="custom"
            idx={idx}
            showMoveUp={showMoveUp}
            showMoveDown={showMoveDown}
            showDelete={showDelete}
            deleteButtonTooltipText="Delete custom section"
          >
            <Input
              label="Section Title"
              labelClassName="col-span-full"
              name="title"
              placeholder="Awards, Certifications, etc."
              value={title}
              onChange={handleCustomChange}
            />
            <BulletListTextarea
              label="Description"
              labelClassName="col-span-full"
              name="descriptions"
              placeholder="Bullet points"
              value={descriptions}
              onChange={handleCustomChange}
            />
          </FormSection>
        );
      })}
    </Form>
  );
};

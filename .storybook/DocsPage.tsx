import { Controls, Description, Primary, Stories, Subtitle, Title } from '@storybook/addon-docs/blocks';
import { Usage } from './Usage';

/** Storybook's usual docs page, with the usage guidance added under the description. */
export function DocsPage() {
  return (
    <>
      <Title />
      <Subtitle />
      <Description of="meta" />
      <Usage />
      <Primary />
      <Controls />
      <Stories />
    </>
  );
}

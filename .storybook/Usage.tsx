import { useOf } from '@storybook/addon-docs/blocks';
import { CheckIcon, CloseIcon } from '../src/shared/icons';
import './Usage.css';

/** Short advice on using a component well. Set it as `parameters.usage` in the component's stories. */
export interface UsageGuidance {
  /** Things to do, each in a sentence or two. */
  do: string[];
  /** Things to avoid, with the reason or what to do instead. Write "Don’t" in each, so that it makes sense by itself. */
  dont: string[];
}

/** Shows a component's usage guidance on its docs page. Pages without any show nothing. */
export function Usage() {
  const { preparedMeta } = useOf('meta', ['meta']);
  const usage: UsageGuidance | undefined = preparedMeta.parameters.usage;
  if (!usage) return null;

  return (
    <div className="sb-unstyled usage">
      <section>
        <h2 className="usage__title usage__title--do">
          <CheckIcon />
          Do
        </h2>
        <ul className="usage__list">
          {usage.do.map((advice) => (
            <li key={advice}>{advice}</li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="usage__title usage__title--dont">
          <CloseIcon />
          Don’t
        </h2>
        <ul className="usage__list">
          {usage.dont.map((advice) => (
            <li key={advice}>{advice}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}

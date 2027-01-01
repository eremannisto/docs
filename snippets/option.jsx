export const Option = ({ name, type, default: defaultValue, required, since, children }) => {
  const anchor = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")

  return (
    <dl className="option" id={anchor}>
      <dt className="option-name">
        <code>{name}</code>
        {required && <span className="option-required">Required</span>}
        {since && <span className="option-since">Since {since}</span>}
      </dt>
      <dd className="option-type">
        {type && <code>{type}</code>}
        {defaultValue && (
          <span>
            Default <code>{defaultValue}</code>
          </span>
        )}
      </dd>
      <dd className="option-text">{children}</dd>
    </dl>
  )
}

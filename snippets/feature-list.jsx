export const FeatureList = ({ items }) => (
  <div className="feature-list">
    {items.map((item) => (
      <div key={item.title} className="feature">
        <span className="feature-icon">
          {item.src ? (
            <span className="feature-image" style={{ maskImage: `url(${item.src})` }} />
          ) : (
            <Icon icon={item.icon} size={20} />
          )}
        </span>
        <div className="feature-text">
          <a className="feature-title" href={item.href}>
            {item.title}
          </a>
          <p>{item.text}</p>
        </div>
        <span className="feature-chevron" />
      </div>
    ))}
  </div>
)

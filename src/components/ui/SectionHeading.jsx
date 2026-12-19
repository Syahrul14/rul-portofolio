const SectionHeading = ({
  title,
  subtitle,
  titleClassName = 'text-rose-500',
  centered = false,
}) => {
  return (
    <div className={centered ? 'mb-10 text-center' : 'mb-10'}>
      <h2 className={`mb-4 text-3xl font-bold ${titleClassName}`}>{title}</h2>
      {subtitle && (
        <p className={`text-gray-200 ${centered ? 'mx-auto max-w-2xl' : 'lg:w-2/5'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;

const MissionBlock = ({
  title,
  description,
}: {
  title: string;
  description: string;
}) => {
  return (
    <div>
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-2 line-clamp-5 max-w-lg text-sm">{description}</p>
    </div>
  );
};

export default MissionBlock;

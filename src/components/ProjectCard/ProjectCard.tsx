interface UserCardProps {
  posterUrl: string; // 项目图片
  title: string; // 标题
  description: Array<string>; // 描述
  dateTime: string;
  technologies: Array<string>;
}

const ProjectCard = ({
  posterUrl,
  title,
  description = [],
  dateTime,
  technologies = [],
}: UserCardProps) => {
  return (
    <div className="bg-[#fac] rounded-[10px] p-[10px] w-full">
      <img className="block object-cover mb-[10px]" src={posterUrl} alt="" />
      <div className="flex justify-between items-center mb-[10px]">
        <h1 className="text-[18px] font-bold mb-[10px]">{title}</h1>
        <span className="text-[12px] text-[#999]">{dateTime}</span>
      </div>
      <p className="text-[14px] text-[#666] mb-[10px]">{description.join(", ")}</p>
      <div className="flex flex-wrap gap-[5px]">
        {technologies.map((tag, index) => (
          <span
            key={index}
            className="bg-[#f0f0f0] text-[12px] text-[#333] px-[10px] py-[5px] rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ProjectCard;

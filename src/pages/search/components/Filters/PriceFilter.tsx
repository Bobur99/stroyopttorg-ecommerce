import {
  Slider,
  SliderRange,
  SliderThumb,
  SliderTrack,
} from "@radix-ui/react-slider";

interface PriceFilterProps {
  range: [number, number];
  onChange: (range: [number, number]) => void;
}

const PriceFilter: React.FC<PriceFilterProps> = ({ range, onChange }) => {
  const [min, max] = range;
  const SLIDER_MIN = 0;
  const SLIDER_MAX = 60000;

  return (
    <div>
      <div className="flex gap-3 mb-3">
        {/* Поле "от" */}
        <div className="flex items-center w-1/2 border rounded-md px-2">
          <span className="text-gray-500 mr-2 whitespace-nowrap">от</span>
          <input
            type="number"
            value={min}
            onChange={(e) => onChange([+e.target.value, max])}
            className="w-full outline-none border-none bg-transparent py-[13px] px-[15px]"
          />
        </div>

        {/* Поле "до" */}
        <div className="flex items-center w-1/2 border rounded-md px-2">
          <span className="text-gray-500 mr-2 whitespace-nowrap">до</span>
          <input
            type="number"
            value={max <= min ? min + 1 : max}
            onChange={(e) => onChange([min, +e.target.value])}
            className="w-full outline-none border-none bg-transparent p-2"
          />
        </div>
      </div>
      <Slider
        value={[min, max]}
        onValueChange={(val: number[]) => onChange([val[0], val[1]])}
        min={SLIDER_MIN}
        max={SLIDER_MAX}
        step={1}
        className="relative flex h-5 w-full select-none touch-none items-center"
      >
        <SliderTrack className="relative h-1 w-full grow overflow-hidden rounded-full bg-gray-300">
          <SliderRange className="absolute h-full bg-blue-500" />
        </SliderTrack>
        <SliderThumb className="block h-5 w-5 rounded-full bg-blue-500 shadow" />
        <SliderThumb className="block h-5 w-5 rounded-full bg-blue-500 shadow" />
      </Slider>
    </div>
  );
};

export default PriceFilter;

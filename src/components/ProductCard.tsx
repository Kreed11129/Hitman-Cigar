import { Plus } from 'lucide-react';
import { CigarFormatOption, CigarProduct, formatCurrency } from '../data/cigars';
import { navigateTo } from '../lib/router';
import { BodyMeter, CigarImage } from './BrandMark';

interface ProductCardProps {
  product: CigarProduct;
  onQuickAdd: (product: CigarProduct, format: CigarFormatOption, quantity: number) => void;
  onQuickView?: (product: CigarProduct) => void;
}

export function ProductCard({ product, onQuickAdd, onQuickView }: ProductCardProps) {
  const openProduct = () => {
    navigateTo(`/product/${product.id}`);
  };

  return (
    <article
      className="group flex flex-col bg-obsidian border border-hairline/70 hover:border-brass/80 transition-colors duration-200 cursor-pointer"
      onClick={openProduct}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openProduct();
        }
      }}
      tabIndex={0}
      role="link"
      aria-label={`View ${product.name}`}
    >
      {/* Image Frame */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-charcoal">
        <CigarImage
          src={product.image}
          alt={product.imageAlt}
          fallbackLabel={product.name}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />

        <span className="absolute top-3.5 left-3.5 bg-obsidian/80 border border-[#4a4134] px-2.5 py-1 text-[9.5px] font-medium uppercase tracking-[0.16em] text-ivory">
          {product.badge}
        </span>

        {/* Hover Actions */}
        <div className="absolute inset-x-3.5 bottom-3.5 flex items-center gap-2 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all duration-200">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (onQuickView) {
                onQuickView(product);
              } else {
                openProduct();
              }
            }}
            className="flex-1 py-2.5 bg-[#0e0c0a]/92 border border-[#5a4e3b] hover:border-brass text-center text-[10px] font-semibold uppercase tracking-[0.18em] text-ivory hover:text-brass transition-colors cursor-pointer whitespace-nowrap"
          >
            QUICK VIEW · DETAILS
          </button>

          <button
            type="button"
            aria-label={`Quick add ${product.name} to bag`}
            title={`Quick add ${product.formats[0].label}`}
            onClick={(e) => {
              e.stopPropagation();
              onQuickAdd(product, product.formats[0], 1);
            }}
            className="w-9 h-[35px] shrink-0 flex items-center justify-center bg-brass hover:bg-brass-hover text-obsidian transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" strokeWidth={2.2} />
          </button>
        </div>
      </div>

      {/* Metadata */}
      <div className="flex-1 flex flex-col px-3.5 pt-4 pb-4">
        <p className="text-[9.5px] font-medium uppercase tracking-[0.18em] text-brass">
          {product.vitolaLine}
        </p>

        <div className="mt-1.5 flex items-baseline justify-between gap-3">
          <h3 className="font-editorial text-[20px] leading-[1.2] text-ivory group-hover:text-brass-hover transition-colors">
            {product.name}
          </h3>
          <span className="font-editorial text-[14.5px] text-brass tabular-nums shrink-0">
            {formatCurrency(product.basePrice)}
          </span>
        </div>

        <p className="mt-1.5 font-editorial text-[12.5px] text-stone/90">{product.notes}</p>

        <div className="mt-auto pt-4">
          <div className="pt-3 border-t border-hairline flex items-center justify-between gap-2">
            <BodyMeter score={product.strengthScore} label={product.bodyLabel} />
            <span className="text-[9.5px] font-medium uppercase tracking-[0.13em] text-ash whitespace-nowrap">
              {product.footerMeta}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

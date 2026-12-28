import { useId, useMemo, useState, type ReactNode } from 'react';
import { cx } from '../../lib/cx';
import { uiColorInkClass, uiColorSoftStyle } from '../../lib/uiScale';
import { Button } from '../Button/Button';
import { IconButton } from '../Button/IconButton';
import { Heading } from '../Heading/Heading';
import { Popover, type PopoverPlacement } from '../Popover/Popover';
import { Skeleton } from '../Skeleton/Skeleton';
import { TextInput } from '../TextInput/TextInput';
import { SearchIcon } from '../textControl';
import {
  mergeLabels,
  type ProductLauncherLabels,
  type ProductLauncherLabelsInput,
} from './productLauncherLabels';
import {
  classifyProduct,
  colorForKey,
  matchesSearch,
  monogram,
  type ProductLauncherEntry,
  type ProductLauncherProduct,
} from './productLauncherProducts';

export type { ProductLauncherLabels, ProductLauncherLabelsInput };

export type ProductLauncherAudience = 'admin' | 'member';

/** Nombre de produits montrés avant « Plus de produits » (la 5e case). */
const VISIBLE = 4;

export type ProductLauncherProps = {
  /**
   * Produits reçus de l'API, déjà filtrés côté serveur : le composant ne
   * reçoit ni ne montre jamais un produit à venir.
   */
  products: readonly ProductLauncherProduct[];
  /** Vue de l'utilisateur. `member` ne lit jamais l'état du paiement. */
  audience?: ProductLauncherAudience;
  /** Chargement : un squelette de la même forme que l'état final. */
  loading?: boolean;
  /** API injoignable ou refus : un message, jamais d'erreur technique. */
  error?: boolean;
  /** Établissement fermé : tout est grisé. */
  establishmentClosed?: boolean;
  /** Paiement attendu. Ignoré pour un `member`. */
  paymentPending?: boolean;
  /** Pied du panneau : offre, lien d'abonnement… fourni par l'hôte. */
  footer?: ReactNode;
  /** Ouverture d'un produit sans `href` (sinon le produit est un lien). */
  onSelectProduct?: (product: ProductLauncherProduct) => void;
  onRetry?: () => void;
  labels?: ProductLauncherLabelsInput;
  placement?: PopoverPlacement;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};

function GridIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
    >
      {[3, 10, 17].flatMap((cx0) =>
        [3, 10, 17].map((cy0) => (
          <circle key={`${cx0}-${cy0}`} cx={cx0} cy={cy0} r="1.6" />
        )),
      )}
    </svg>
  );
}

function TileBadge({ kind }: { kind: 'plus' | 'lock' }) {
  return (
    <span
      aria-hidden="true"
      className="bg-surface-raised border-line text-fg-muted absolute -right-1 -bottom-1 grid size-5 place-items-center rounded-full border"
    >
      <svg
        width="10"
        height="10"
        viewBox="0 0 10 10"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      >
        {kind === 'plus' ? (
          <path d="M5 1.5v7M1.5 5h7" />
        ) : (
          <>
            <rect x="2" y="4.5" width="6" height="4" rx="1" />
            <path d="M3.5 4.5V3a1.5 1.5 0 0 1 3 0v1.5" />
          </>
        )}
      </svg>
    </span>
  );
}

function ProductIcon({
  product,
  muted,
  badge,
}: {
  product: ProductLauncherProduct;
  muted: boolean;
  badge?: 'plus' | 'lock';
}) {
  const color = colorForKey(product.key);
  return (
    <span
      aria-hidden="true"
      data-d-ui-product-icon=""
      style={uiColorSoftStyle(color, 22)}
      className={cx(
        'relative grid size-11 place-items-center rounded-xl text-lg font-semibold',
        uiColorInkClass[color],
        muted && 'opacity-50 saturate-50',
      )}
    >
      {monogram(product.name)}
      {badge ? <TileBadge kind={badge} /> : null}
    </span>
  );
}

const interactiveClass =
  'hover:bg-surface-hover focus-visible:ring-focus focus-visible:ring-2';

const tileClass =
  'flex w-full min-w-0 flex-col items-center gap-2 rounded-xl px-1 py-3 text-center text-xs outline-none';

function Tile({
  entry,
  audience,
  labels,
  onSelectProduct,
}: {
  entry: ProductLauncherEntry;
  audience: ProductLauncherAudience;
  labels: ProductLauncherLabels;
  onSelectProduct?: (product: ProductLauncherProduct) => void;
}) {
  const { product, section, reason } = entry;
  const caption =
    reason === undefined
      ? undefined
      : (audience === 'admin' ? labels.reasonAdmin : labels.reasonMember)[reason];
  const muted = section !== 'open';
  const badge = section === 'add' ? (audience === 'admin' ? 'plus' : 'lock') : undefined;

  const content = (
    <>
      <ProductIcon product={product} muted={muted} badge={badge} />
      <span className={cx('font-medium break-words', muted && 'text-fg-muted')}>
        {product.name}
      </span>
      {product.summary ? (
        <span className="d-ui-visually-hidden">{product.summary}</span>
      ) : null}
      {caption ? (
        <span className="text-fg-muted text-xs leading-tight break-words">{caption}</span>
      ) : null}
    </>
  );

  // Un produit ouvrable est un lien ou un bouton ; tout le reste est du texte,
  // jamais un bouton mort.
  if (section === 'open' && product.href) {
    return (
      <a href={product.href} className={cx(tileClass, interactiveClass)}>
        {content}
      </a>
    );
  }
  if (section === 'open' && onSelectProduct) {
    return (
      <button
        type="button"
        onClick={() => onSelectProduct(product)}
        className={cx(tileClass, interactiveClass)}
      >
        {content}
      </button>
    );
  }
  return <div className={tileClass}>{content}</div>;
}

function Grid({ children }: { children: ReactNode }) {
  return <ul className="grid list-none grid-cols-5 gap-0.5 p-0">{children}</ul>;
}

function LoadingGrid() {
  return (
    <div aria-hidden="true" className="flex flex-col gap-3">
      <Skeleton height={36} className="rounded-md" />
      <Grid>
        {Array.from({ length: VISIBLE + 1 }, (_, index) => (
          <li key={index} className="flex flex-col items-center gap-2 px-1 py-3">
            <Skeleton size={44} className="rounded-xl" />
            <Skeleton shape="text" width="70%" />
          </li>
        ))}
      </Grid>
    </div>
  );
}

type LauncherPanelProps = Pick<
  ProductLauncherProps,
  | 'products'
  | 'loading'
  | 'error'
  | 'establishmentClosed'
  | 'paymentPending'
  | 'footer'
  | 'onSelectProduct'
  | 'onRetry'
> & {
  audience: ProductLauncherAudience;
  labels: ProductLauncherLabels;
};

/**
 * Contenu du panneau. `Popover` le démonte à chaque fermeture : la recherche et
 * « Plus de produits » vivent ici, pour repartir à zéro à chaque ouverture, en
 * mode libre comme en mode contrôlé.
 */
function LauncherPanel({
  products,
  audience,
  loading = false,
  error = false,
  establishmentClosed = false,
  paymentPending = false,
  footer,
  onSelectProduct,
  onRetry,
  labels,
}: LauncherPanelProps) {
  const addHeadingId = useId();
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);

  const entries = useMemo(
    () =>
      products
        .map((product) => classifyProduct(product, establishmentClosed))
        .filter((entry) => entry.section !== 'hidden'),
    [products, establishmentClosed],
  );

  const searching = query.trim() !== '';
  const found = entries.filter((entry) => matchesSearch(entry.product, query));
  const main = found.filter((entry) => entry.section !== 'add');
  const add = found.filter((entry) => entry.section === 'add');
  const hasMore = !searching && main.length > VISIBLE;
  const shownMain = hasMore && !expanded ? main.slice(0, VISIBLE) : main;

  const showPayment = audience === 'admin' && paymentPending;

  const noResult = !loading && !error && entries.length > 0 && found.length === 0;
  const statusMessage = loading ? labels.loading : noResult ? labels.noResult : '';

  const grids =
    entries.length === 0 ? (
      <p className="text-fg-muted px-1 py-4 text-center text-sm">{labels.empty}</p>
    ) : found.length === 0 ? null : (
      <>
        {main.length > 0 ? (
          <Grid>
            {shownMain.map((entry) => (
              <li key={entry.product.key} className="min-w-0">
                <Tile
                  entry={entry}
                  audience={audience}
                  labels={labels}
                  onSelectProduct={onSelectProduct}
                />
              </li>
            ))}
            {hasMore ? (
              <li className="min-w-0">
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setExpanded((value) => !value)}
                  className={cx(tileClass, interactiveClass)}
                >
                  <span
                    aria-hidden="true"
                    className="text-fg-muted grid size-11 place-items-center"
                  >
                    <GridIcon />
                  </span>
                  <span className="font-medium">
                    {expanded ? labels.less : labels.more}
                  </span>
                </button>
              </li>
            ) : null}
          </Grid>
        ) : null}

        {add.length > 0 ? (
          <section aria-labelledby={addHeadingId} className="border-line border-t pt-3">
            <Heading level={2} size="body" id={addHeadingId} className="px-1 pb-2">
              {audience === 'admin' ? labels.add : labels.notIncluded}
            </Heading>
            <Grid>
              {add.map((entry) => (
                <li key={entry.product.key} className="min-w-0">
                  <Tile entry={entry} audience={audience} labels={labels} />
                </li>
              ))}
            </Grid>
            {audience === 'member' ? (
              <p className="text-fg-muted px-1 pt-2 text-xs">{labels.memberHint}</p>
            ) : null}
          </section>
        ) : null}
      </>
    );

  const content = loading ? (
    <LoadingGrid />
  ) : error ? (
    <div className="flex flex-col items-start gap-2 p-3 text-sm">
      <p role="alert">{labels.error}</p>
      {onRetry ? (
        <Button variant="ghost" size="sm" onClick={onRetry}>
          {labels.retry}
        </Button>
      ) : null}
    </div>
  ) : (
    <>
      {showPayment ? (
        <p className="bg-warning/10 text-fg rounded-lg px-3 py-2 text-xs">
          {labels.paymentPending}
        </p>
      ) : null}
      {grids}
    </>
  );

  return (
    <div data-d-ui-product-launcher="">
      <div className="flex flex-col gap-3">
        {loading || error ? null : (
          <TextInput
            type="search"
            icon={<SearchIcon />}
            aria-label={labels.search}
            placeholder={labels.search}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        )}
        {/*
         * Une seule région live, toujours montée : un `role="status"` inséré en
         * même temps que son texte n'est pas annoncé de façon fiable. Elle porte
         * « chargement » (masqué : les squelettes sont à l'écran) ou « aucun
         * résultat » (visible : rien d'autre ne l'affiche).
         */}
        <div
          role="status"
          className={
            noResult
              ? 'text-fg-muted px-1 py-4 text-center text-sm'
              : 'd-ui-visually-hidden'
          }
        >
          {statusMessage}
        </div>
        {content}
      </div>
      {footer && !loading ? (
        <div className="border-line mt-3 flex items-center justify-between gap-3 border-t pt-3 text-xs">
          {footer}
        </div>
      ) : null}
    </div>
  );
}

/**
 * Lanceur de produits : un bouton à neuf points qui ouvre la liste des
 * produits Dudalo de l'établissement.
 *
 * **Le composant ne connaît aucun produit.** Noms, résumés et états viennent de
 * l'API ; un produit déclaré demain au catalogue apparaît sans nouveau code,
 * avec un monogramme coloré déduit de sa clé. Il ne montre que ce qu'on lui
 * donne : le filtre des produits à venir se fait côté API, jamais ici.
 *
 * La couleur de la bordure suit la marque du tenant (`--d-ui-color-brand`),
 * que le portail du `Popover` reprend de l'hôte.
 */
export function ProductLauncher({
  products,
  audience = 'member',
  loading = false,
  error = false,
  establishmentClosed = false,
  paymentPending = false,
  footer,
  onSelectProduct,
  onRetry,
  labels: labelsInput,
  placement = 'bottom-end',
  open,
  defaultOpen,
  onOpenChange,
}: ProductLauncherProps) {
  const labels = useMemo(() => mergeLabels(labelsInput), [labelsInput]);

  return (
    <Popover
      trapFocus
      arrow={false}
      placement={placement}
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      aria-label={labels.trigger}
      className="border-brand w-[min(26rem,calc(100vw-1rem))] max-w-none border-2 p-3"
      content={
        <LauncherPanel
          products={products}
          audience={audience}
          loading={loading}
          error={error}
          establishmentClosed={establishmentClosed}
          paymentPending={paymentPending}
          footer={footer}
          onSelectProduct={onSelectProduct}
          onRetry={onRetry}
          labels={labels}
        />
      }
    >
      <IconButton
        variant="ghost"
        radius="control"
        icon={<GridIcon />}
        aria-label={labels.trigger}
      />
    </Popover>
  );
}

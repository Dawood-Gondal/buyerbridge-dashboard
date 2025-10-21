import { Layer } from '@/creative-studio/domain/layered-designer/models/Layer';
import { ImageAsset } from '@/creative-studio/domain/assets/models/ImageAsset';
import { TextAsset } from '@/creative-studio/domain/assets/models/TextAsset';
import { AssetType } from '@/creative-studio/domain/assets/models/types';

export const createImageLayer = (defaultAttributes) => {
  let layer = new Layer();

  layer.asset = new ImageAsset(
    1,
    AssetType.Image,
    'some-name',
    'some-thumbnail',
    1
  );

  layer = Object.assign(layer, defaultAttributes);

  return layer;
};

export const createTextLayer = () => {
  const layer = new Layer();

  layer.asset = new TextAsset();
  layer.asset.type = AssetType.Text;

  return layer;
};

export class LayeredDesignerFake {
  initialCard;
  previousCard;
  currentCard;
  mainCardSizeDimensions;

  layer;

  setLayer(layer) {
    this.layer = layer;

    return this;
  }

  getLayer() {
    return this.layer;
  }

  positionLayer({ left, top }) {
    this.layer.position = {
      left,
      top,
    };

    return this;
  }

  setLayerDimension({ width, height }, { hasToOverWriteBase = false } = {}) {
    this.layer.dimensions = {
      width,
      height,
    };

    if (hasToOverWriteBase) {
      this.layer.originalBaseDimensions.layerOriginalDimensions = {
        width,
        height,
      };
    }

    return this;
  }

  resizeLayerAsUserAction({ width, height }) {
    this.setLayerDimension({ width, height }, { hasToOverWriteBase: true });

    return this;
  }

  anchorLayer(anchorPosition) {
    this.layer.anchorPosition = anchorPosition;

    return this;
  }

  selectCard(card) {
    if (!this.initialCard) {
      this.initialCard = card;
      this.mainCardSizeDimensions = card;
      this.layer.setInitialPositionAndDimensions({
        dimensions: this.initialCard,
      });
    }

    this.previousCard = this.currentCard;
    this.currentCard = card;

    if (this.previousCard) {
      this.layer.updateLayerPositionAndDimensions(
        this.previousCard,
        this.currentCard,
        this.mainCardSizeDimensions
      );
    }

    return this;
  }

  log() {
    console.log(JSON.stringify(this, null, 2));

    return this;
  }

  lockLayerSize() {
    this.layer.alterations.hasToKeepSize = true;

    return this;
  }
}

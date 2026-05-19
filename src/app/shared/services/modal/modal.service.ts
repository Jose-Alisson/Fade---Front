import { ComponentRef, Injectable, Injector, TemplateRef } from '@angular/core';
import { Overlay, OverlayRef } from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import { Modal } from '../../comp/modal/modal.component';

@Injectable({
  providedIn: 'root'
})
export class ModalService {

  private openModals: { id: string, over: OverlayRef, ref: ComponentRef<any> }[] = [];

  constructor(private overlay: Overlay) { }

  open(template: TemplateRef<any>, context: any = {}, id?: string) {
    const i = id ?? crypto.randomUUID()
    const overlayRef = this.overlay.create({
      hasBackdrop: true,
      backdropClass: 'modal-backdrop',
      positionStrategy: this.overlay.position().global().centerHorizontally().centerVertically(),
      scrollStrategy: this.overlay.scrollStrategies.block()
    });

    const portal = new ComponentPortal(Modal);
    const modalRef = overlayRef.attach(portal);

    modalRef.instance.template = template;
    modalRef.instance.context = context;
    modalRef.instance.active = true;

    this.openModals.push({ id: i, over: overlayRef, ref: modalRef });

    modalRef.instance.closeEvent.subscribe(() => {
      overlayRef.dispose();
      this.openModals = this.openModals.filter(ref => ref.over !== overlayRef);
    });

    return modalRef.instance;
  }

  closeAll() {
    this.openModals.forEach(ref => ref.over.dispose());
    this.openModals = [];
  }

  close(id: string) {
    const modalIndex = this.openModals.findIndex(m => m.id === id);
    if (modalIndex !== -1) {
      const modal = this.openModals[modalIndex];
      modal.ref.instance.closeEvent.emit()
      modal.over.dispose();
      this.openModals.splice(modalIndex, 1);
    }
  }

  active(id: string) {
    const modalIndex = this.openModals.findIndex(m => m.id === id);
    if (modalIndex !== -1) {
      // return this.openModals[modalIndex].ref.a
    }
  }
}

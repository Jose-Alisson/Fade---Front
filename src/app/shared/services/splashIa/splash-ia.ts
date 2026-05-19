import { Overlay, OverlayRef } from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import { Injectable } from '@angular/core';
import { SplashIa } from '../../comp/splash-ia/splash-ia';

@Injectable({
  providedIn: 'root',
})
export class SplashIaService {

  private splash?: OverlayRef

  constructor(private overlay: Overlay) { }

  view() {
    const overlayRef = this.overlay.create({
      hasBackdrop: true,
      backdropClass: 'modal-backdrop',
      positionStrategy: this.overlay.position().global().centerHorizontally().centerVertically(),
      scrollStrategy: this.overlay.scrollStrategies.block()
    });

    const portal = new ComponentPortal(SplashIa)
    const splashRef = overlayRef.attach(portal)

    this.splash = overlayRef
  }

  close(){
    if(this.splash){
      this.splash.dispose()
    }
  }
}

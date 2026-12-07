;; This Source Code Form is subject to the terms of the Mozilla Public
;; License, v. 2.0. If a copy of the MPL was not distributed with this
;; file, You can obtain one at http://mozilla.org/MPL/2.0/.
;;
;; Copyright (c) KALEIDOS SUBSIDIARY SL

(ns app.main.data.shortcuts-presets
  "Built-in shortcut presets. Each preset uses the same shape as an
   exported custom-shortcuts file, so it goes through the import flow."
  (:require
   [app.main.data.shortcuts :as ds]))

(defn get-figma-preset
  "Returns the Figma-style preset. Modifier keys follow the user's
   platform: `ds/c-mod` gives command on macOS and ctrl elsewhere. An empty
   command disables a default shortcut that would clash with the preset."
  []
  {:workspace
   {:draw-frame               "f"
    :draw-ellipse             "o"
    :draw-curve               "shift+p"
    :toggle-layers            (ds/a-mod "1")
    :toggle-assets            (ds/a-mod "2")
    :toggle-rulers            "shift+r"
    :show-pixel-grid          "shift+'"
    :hide-ui                  (ds/c-mod "\\")
    :rename                   (ds/c-mod "r")
    :insert-image             (ds/c-mod "shift+k")
    :paste-replace            (ds/c-mod "shift+r")
    :ungroup                  (ds/c-mod "shift+g")
    :mask                     (ds/ca-mod "m")
    :bool-difference          (ds/ca-mod "s")
    :bool-exclude             (ds/ca-mod "x")
    :create-component-variant (ds/ca-mod "k")
    :detach-component         (ds/ca-mod "b")
    :bring-front              "]"
    :bring-back               "["
    :bring-forward            (ds/c-mod "]")
    :bring-backward           (ds/c-mod "[")
    :h-distribute             "shift+alt+h"
    :v-distribute             "shift+alt+v"
    :toggle-focus-mode        ""
    :toggle-alignment         ""
    :toggle-snap-ruler-guide  ""}})

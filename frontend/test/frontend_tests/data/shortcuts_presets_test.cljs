;; This Source Code Form is subject to the terms of the Mozilla Public
;; License, v. 2.0. If a copy of the MPL was not distributed with this
;; file, You can obtain one at http://mozilla.org/MPL/2.0/.
;;
;; Copyright (c) KALEIDOS SUBSIDIARY SL

(ns frontend-tests.data.shortcuts-presets-test
  (:require
   [app.main.data.shortcuts :as ds]
   [app.main.data.shortcuts-presets :as sut]
   [app.main.data.workspace.shortcuts :as wsc]
   [app.main.ui.settings.shortcuts :as settings]
   [cljs.test :as t :include-macros true]))

(defn- get-commands
  "Returns the commands of a shortcut definition as a sequence."
  [shortcut]
  (let [command (:command shortcut)]
    (if (vector? command) command [command])))

(t/deftest figma-preset-imports-without-skipped-entries
  (let [preset                      (sut/get-figma-preset)
        {:keys [shortcuts skipped]} (settings/sanitize-imported-shortcuts preset)]
    (t/is (empty? skipped))
    (t/is (= preset shortcuts))))

(t/deftest figma-preset-passes-import-validation
  (t/is (= {:valid? true}
           (settings/validate-imported-shortcuts (sut/get-figma-preset)))))

(t/deftest figma-preset-leaves-no-workspace-conflicts
  (let [preset    (get (sut/get-figma-preset) :workspace)
        applied   (ds/apply-custom-overrides wsc/shortcuts
                                             {:workspace preset}
                                             :workspace)
        owners    (reduce-kv
                   (fn [acc sc-key shortcut]
                     (reduce #(update %1 %2 (fnil conj #{}) sc-key)
                             acc
                             (get-commands shortcut)))
                   {}
                   applied)
        shared    (into {}
                        (keep (fn [[sc-key command]]
                                (let [others (disj (get owners command) sc-key)]
                                  (when (and (not= "" command) (seq others))
                                    [command others]))))
                        preset)]
    (t/is (= {} shared))))

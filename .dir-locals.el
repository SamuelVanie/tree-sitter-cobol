;;; Directory Local Variables            -*- no-byte-compile: t -*-
;;; For more information see (info "(emacs) Directory Variables")

((nil . ((tab-width . 2)
         (projectile-project-compilation-cmd . "tree-sitter generate")
         (projectile-project-test-cmd . "tree-sitter test")
         (eval . (progn
                   (add-to-list 'projectile-tasks '("" . ""))
                   (add-hook 'js-mode-hook #'lsp-deferred)
                   (add-hook 'js-ts-mode-hook #'lsp-deferred)
                   (with-eval-after-load 'yasnippet
                     (yas-define-snippets
                      'tree-sitter-cobol-project
                      '(("testcase"
                         "${1:$(make-string (string-width yas-text) ?\\=)}
${1:Title}
${1:$(make-string (string-width yas-text) ?\\=)}

$2

---

$3"
                         "Tree-sitter test case" nil nil
                         ((yas-indent-line 'nothing)))))
                     (add-to-list 'yas-extra-modes 'tree-sitter-cobol-project))))))
 (js-ts-mode . ((js-indent-level . 2))))

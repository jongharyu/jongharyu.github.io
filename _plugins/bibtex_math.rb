# Keep TeX math intact for MathJax while decoding accents in BibTeX prose.
class BibTeXMath < BibTeX::Filter
  def apply(value)
    value.to_s.split(/(?<!\\)[$]{1,2}([^$]+)[$]{1,2}/).map.with_index do |part, index|
      next LaTeX.decode(part) if index.even?

      # Kramdown uses double dollars for math and treats literal bars as table separators.
      math = part.gsub('\|', '\Vert ').gsub('|', '\vert ')
      "$$#{math}$$"
    end.join
  end
end

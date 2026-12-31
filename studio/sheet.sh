# contact sheets of test shots: bash sheet.sh NAME  ->  NAME/s/sheet-*.png
cd $1/s && rm -f sheet* && montage *.jpg -label '%f' -resize 400x -tile 5x2 -geometry +4+4 sheet.png

import { CardMedia } from "@mui/material";
import type { ProductImageProps } from "../../types/Product";

export default function ProductImage({
    src,
    alt,
    layoutDetail = false,
    thumbnail = false
} : ProductImageProps) {

    return (
        <CardMedia
            component='img'
            src={src}
            alt={alt}
            sx={{
                width: thumbnail ? 120 : '100%',
                maxHeight: layoutDetail ? '80vh' : 'none',
                aspectRatio: 2/3,
                objectFit: 'cover',
                flexShrink: 0
            }}
        />
       
    )
}
// import { v2 as cloudinary } from 'cloudinary';
// import { unlink } from 'fs/promises';

// cloudinary.config({
//     cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
//     api_key: process.env.CLOUDINARY_API_KEY,
//     api_secret: process.env.CLOUDINARY_API_SECRET,
// });

// /**
//  * Upload file to cloudinary
//  * @param filePath - local file path (e.g. './uploads/img.jpg')
//  * @param folder - optional folder in cloudinary (default = 'clinic')
//  * @returns secure_url and public_id
//  */
// export const uploadToCloudinary = async (
//     filePath: string,
//     folder = 'clinic',
// ): Promise<{ secure_url: string; public_id: string }> => {
//     try {
//         const result = await cloudinary.uploader.upload(filePath, {
//             folder,
//             resource_type: 'auto', // supports image/pdf/video
//         });

//         // Remove local file after upload (optional)
//         await unlink(filePath);

//         return {
//             secure_url: result.secure_url,
//             public_id: result.public_id,
//         };
//     } catch (error) {
//         console.error('Cloudinary upload error:', error);
//         throw error;
//     }
// };

// /**
//  * Delete file from cloudinary
//  * @param publicId - file public ID (e.g. 'clinic/abc123')
//  */
// export const deleteFromCloudinary = async (publicId: string) => {
//     try {
//         return await cloudinary.uploader.destroy(publicId);
//     } catch (error) {
//         console.error('Cloudinary delete error:', error);
//         throw error;
//     }
// };
import { v2 as cloudinary } from 'cloudinary';
import { Readable } from 'stream';

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.API_KEY,
    api_secret: process.env.API_SECRET,
});

export const uploadBufferToCloudinary = (
    buffer: Buffer,
    folder = 'clinic',
): Promise<{ secure_url: string; public_id: string }> => {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            {
                folder,
                resource_type: 'auto',
            },
            (error, result) => {
                if (error) return reject(error);
                resolve({
                    secure_url: result?.secure_url ?? '',
                    public_id: result?.public_id ?? '',
                });
            },
        );

        Readable.from(buffer).pipe(stream);
    });
};
